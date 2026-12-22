import type { WorkerHandlerContext } from "@/lib/workers/tool-worker-handler";
import { applyFilter, type FilterName, type FilterParams } from "@/lib/image/filters";

export interface ImageAdjustments {
    brightness: number;
    contrast: number;
    saturation: number;
    blur: number;
    grayscale: boolean;
    sepia: boolean;
    invert: boolean;
}

export interface CropRect {
    x: number;
    y: number;
    width: number;
    height: number;
}

export type ImageExportFormat = "png" | "jpeg";

export type ImageJob =
    | {
          op: "applyAdjustments";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          adjustments: ImageAdjustments;
      }
    | {
          op: "rotate90";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          clockwise: boolean;
      }
    | {
          op: "flip";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          horizontal: boolean;
      }
    | {
          op: "crop";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          rect: CropRect;
      }
    | {
          op: "resize";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          targetWidth: number;
          targetHeight: number;
      }
    | {
          op: "export";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          adjustments: ImageAdjustments;
          /** Canvas 2D CSS filter string; applied via OffscreenCanvas when available. */
          filter?: string;
          format: ImageExportFormat;
          quality: number;
      }
    | {
          op: "halftone";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          size: number;
          angle: number;
      }
    | {
          op: "filter";
          width: number;
          height: number;
          pixels: ArrayBuffer;
          filter: FilterName;
          params: FilterParams;
      };

export interface ImageJobResult {
    width: number;
    height: number;
    pixels: ArrayBuffer;
    /** Present when OffscreenCanvas could encode the export in the worker. */
    encoded?: ArrayBuffer;
    mimeType?: string;
}

function pixelsOf(buffer: ArrayBuffer): Uint8ClampedArray<ArrayBuffer> {
    return new Uint8ClampedArray(buffer);
}

function asArrayBuffer(view: Uint8ClampedArray): ArrayBuffer {
    return view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength) as ArrayBuffer;
}

function copyBuffer(source: ArrayBuffer): ArrayBuffer {
    return source.slice(0);
}

function yieldProgress(
    ctx: WorkerHandlerContext | undefined,
    done: number,
    total: number,
    message: string,
    stage: string
): void {
    ctx?.throwIfAborted();
    if (!ctx || total <= 0) return;
    ctx.reportProgress(done / total, message, stage);
}

/**
 * CSS `brightness(X%)` multiplies each channel by X/100.
 * CSS `contrast(X%)` is `((v/255 - 0.5) * X/100 + 0.5) * 255`.
 * Saturation uses Rec.709 luma, matching Canvas 2D `saturate()`.
 */
export function applyAdjustments(
    width: number,
    height: number,
    source: ArrayBuffer,
    adjustments: ImageAdjustments,
    ctx?: WorkerHandlerContext
): ArrayBuffer {
    const data = pixelsOf(copyBuffer(source));
    const b = adjustments.brightness / 100;
    const c = adjustments.contrast / 100;
    const s = adjustments.saturation / 100;
    const total = width * height;
    const reportEvery = Math.max(1, Math.floor(height / 20));

    for (let y = 0; y < height; y++) {
        if (y % reportEvery === 0) {
            yieldProgress(ctx, y * width, total, "Adjusting colours…", "filters");
        }
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            let r = data[i] * b;
            let g = data[i + 1] * b;
            let bl = data[i + 2] * b;

            r = ((r / 255 - 0.5) * c + 0.5) * 255;
            g = ((g / 255 - 0.5) * c + 0.5) * 255;
            bl = ((bl / 255 - 0.5) * c + 0.5) * 255;

            const luma = 0.2126 * r + 0.7152 * g + 0.0722 * bl;
            r = luma + (r - luma) * s;
            g = luma + (g - luma) * s;
            bl = luma + (bl - luma) * s;

            data[i] = r;
            data[i + 1] = g;
            data[i + 2] = bl;
        }
    }

    // Match Canvas 2D filter order: blur, then grayscale / sepia / invert.
    if (adjustments.blur > 0) {
        boxBlur(data, width, height, Math.max(1, Math.round(adjustments.blur)), ctx);
    }

    if (adjustments.grayscale || adjustments.sepia || adjustments.invert) {
        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i + 1];
            let bl = data[i + 2];
            if (adjustments.grayscale) {
                const luma = 0.2126 * r + 0.7152 * g + 0.0722 * bl;
                r = g = bl = luma;
            }
            if (adjustments.sepia) {
                const sr = 0.393 * r + 0.769 * g + 0.189 * bl;
                const sg = 0.349 * r + 0.686 * g + 0.168 * bl;
                const sb = 0.272 * r + 0.534 * g + 0.131 * bl;
                r = sr;
                g = sg;
                bl = sb;
            }
            if (adjustments.invert) {
                r = 255 - r;
                g = 255 - g;
                bl = 255 - bl;
            }
            data[i] = r;
            data[i + 1] = g;
            data[i + 2] = bl;
        }
    }

    ctx?.reportProgress(1, "Adjustments applied.", "filters");
    return asArrayBuffer(data);
}

/** Separable box blur approximating CSS `blur(Npx)`. */
function boxBlur(
    data: Uint8ClampedArray,
    width: number,
    height: number,
    radius: number,
    ctx?: WorkerHandlerContext
): void {
    const tmp = new Uint8ClampedArray(data.length);
    const passes = 2;
    for (let pass = 0; pass < passes; pass++) {
        blurAxis(data, tmp, width, height, radius, true);
        ctx?.throwIfAborted();
        blurAxis(tmp, data, width, height, radius, false);
        yieldProgress(ctx, pass + 1, passes, "Blurring…", "blur");
    }
}

function blurAxis(
    src: Uint8ClampedArray,
    dst: Uint8ClampedArray,
    width: number,
    height: number,
    radius: number,
    horizontal: boolean
): void {
    const window = radius * 2 + 1;
    if (horizontal) {
        for (let y = 0; y < height; y++) {
            let r = 0;
            let g = 0;
            let b = 0;
            let a = 0;
            for (let k = -radius; k <= radius; k++) {
                const x = clampIndex(k, width);
                const i = (y * width + x) * 4;
                r += src[i];
                g += src[i + 1];
                b += src[i + 2];
                a += src[i + 3];
            }
            for (let x = 0; x < width; x++) {
                const i = (y * width + x) * 4;
                dst[i] = r / window;
                dst[i + 1] = g / window;
                dst[i + 2] = b / window;
                dst[i + 3] = a / window;
                const xLeave = clampIndex(x - radius, width);
                const xEnter = clampIndex(x + radius + 1, width);
                const leave = (y * width + xLeave) * 4;
                const enter = (y * width + xEnter) * 4;
                r += src[enter] - src[leave];
                g += src[enter + 1] - src[leave + 1];
                b += src[enter + 2] - src[leave + 2];
                a += src[enter + 3] - src[leave + 3];
            }
        }
        return;
    }
    for (let x = 0; x < width; x++) {
        let r = 0;
        let g = 0;
        let b = 0;
        let a = 0;
        for (let k = -radius; k <= radius; k++) {
            const y = clampIndex(k, height);
            const i = (y * width + x) * 4;
            r += src[i];
            g += src[i + 1];
            b += src[i + 2];
            a += src[i + 3];
        }
        for (let y = 0; y < height; y++) {
            const i = (y * width + x) * 4;
            dst[i] = r / window;
            dst[i + 1] = g / window;
            dst[i + 2] = b / window;
            dst[i + 3] = a / window;
            const yLeave = clampIndex(y - radius, height);
            const yEnter = clampIndex(y + radius + 1, height);
            const leave = (yLeave * width + x) * 4;
            const enter = (yEnter * width + x) * 4;
            r += src[enter] - src[leave];
            g += src[enter + 1] - src[leave + 1];
            b += src[enter + 2] - src[leave + 2];
            a += src[enter + 3] - src[leave + 3];
        }
    }
}

function clampIndex(value: number, max: number): number {
    if (value < 0) return 0;
    if (value >= max) return max - 1;
    return value;
}

export function rotate90(
    width: number,
    height: number,
    source: ArrayBuffer,
    clockwise: boolean,
    ctx?: WorkerHandlerContext
): { width: number; height: number; pixels: ArrayBuffer } {
    const src = pixelsOf(source);
    const dest = new Uint8ClampedArray(src.length);
    const reportEvery = Math.max(1, Math.floor(height / 20));
    for (let y = 0; y < height; y++) {
        if (y % reportEvery === 0) yieldProgress(ctx, y, height, "Rotating…", "rotate");
        for (let x = 0; x < width; x++) {
            const si = (y * width + x) * 4;
            const dx = clockwise ? height - 1 - y : y;
            const dy = clockwise ? x : width - 1 - x;
            const di = (dy * height + dx) * 4;
            dest[di] = src[si];
            dest[di + 1] = src[si + 1];
            dest[di + 2] = src[si + 2];
            dest[di + 3] = src[si + 3];
        }
    }
    ctx?.reportProgress(1, "Rotated.", "rotate");
    return { width: height, height: width, pixels: asArrayBuffer(dest) };
}

export function flipPixels(
    width: number,
    height: number,
    source: ArrayBuffer,
    horizontal: boolean,
    ctx?: WorkerHandlerContext
): ArrayBuffer {
    const src = pixelsOf(source);
    const dest = new Uint8ClampedArray(src.length);
    const reportEvery = Math.max(1, Math.floor(height / 20));
    for (let y = 0; y < height; y++) {
        if (y % reportEvery === 0) yieldProgress(ctx, y, height, "Flipping…", "flip");
        for (let x = 0; x < width; x++) {
            const si = (y * width + x) * 4;
            const dx = horizontal ? width - 1 - x : x;
            const dy = horizontal ? y : height - 1 - y;
            const di = (dy * width + dx) * 4;
            dest[di] = src[si];
            dest[di + 1] = src[si + 1];
            dest[di + 2] = src[si + 2];
            dest[di + 3] = src[si + 3];
        }
    }
    ctx?.reportProgress(1, "Flipped.", "flip");
    return asArrayBuffer(dest);
}

export function cropPixels(
    width: number,
    height: number,
    source: ArrayBuffer,
    rect: CropRect,
    ctx?: WorkerHandlerContext
): { width: number; height: number; pixels: ArrayBuffer } {
    const sx = Math.round(rect.x * width);
    const sy = Math.round(rect.y * height);
    const sw = Math.max(1, Math.round(rect.width * width));
    const sh = Math.max(1, Math.round(rect.height * height));
    const src = pixelsOf(source);
    const dest = new Uint8ClampedArray(sw * sh * 4);
    for (let y = 0; y < sh; y++) {
        if (y % 8 === 0) yieldProgress(ctx, y, sh, "Cropping…", "crop");
        const srcY = Math.min(height - 1, Math.max(0, sy + y));
        for (let x = 0; x < sw; x++) {
            const srcX = Math.min(width - 1, Math.max(0, sx + x));
            const si = (srcY * width + srcX) * 4;
            const di = (y * sw + x) * 4;
            dest[di] = src[si];
            dest[di + 1] = src[si + 1];
            dest[di + 2] = src[si + 2];
            dest[di + 3] = src[si + 3];
        }
    }
    ctx?.reportProgress(1, "Cropped.", "crop");
    return { width: sw, height: sh, pixels: asArrayBuffer(dest) };
}

/** Bilinear resize — used when OffscreenCanvas is unavailable. */
export function resizePixels(
    width: number,
    height: number,
    source: ArrayBuffer,
    targetWidth: number,
    targetHeight: number,
    ctx?: WorkerHandlerContext
): { width: number; height: number; pixels: ArrayBuffer } {
    const tw = Math.max(1, Math.round(targetWidth));
    const th = Math.max(1, Math.round(targetHeight));
    const src = pixelsOf(source);
    const dest = new Uint8ClampedArray(tw * th * 4);
    const xRatio = (width - 1) / Math.max(1, tw - 1);
    const yRatio = (height - 1) / Math.max(1, th - 1);
    const reportEvery = Math.max(1, Math.floor(th / 20));

    for (let y = 0; y < th; y++) {
        if (y % reportEvery === 0) yieldProgress(ctx, y, th, "Resizing…", "resize");
        const sy = y * yRatio;
        const y0 = Math.floor(sy);
        const y1 = Math.min(height - 1, y0 + 1);
        const fy = sy - y0;
        for (let x = 0; x < tw; x++) {
            const sx = x * xRatio;
            const x0 = Math.floor(sx);
            const x1 = Math.min(width - 1, x0 + 1);
            const fx = sx - x0;
            const di = (y * tw + x) * 4;
            for (let c = 0; c < 4; c++) {
                const p00 = src[(y0 * width + x0) * 4 + c];
                const p10 = src[(y0 * width + x1) * 4 + c];
                const p01 = src[(y1 * width + x0) * 4 + c];
                const p11 = src[(y1 * width + x1) * 4 + c];
                const top = p00 + (p10 - p00) * fx;
                const bottom = p01 + (p11 - p01) * fx;
                dest[di + c] = top + (bottom - top) * fy;
            }
        }
    }
    ctx?.reportProgress(1, "Resized.", "resize");
    return { width: tw, height: th, pixels: asArrayBuffer(dest) };
}

export function halftonePixels(
    width: number,
    height: number,
    source: ArrayBuffer,
    size = 4,
    angle = 45
): ArrayBuffer {
    const src = pixelsOf(source);
    const dest = new Uint8ClampedArray(src.length);
    const cell = Math.max(1, size);
    const radians = (angle * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const half = cell / 2;
    const maxDistance = half * Math.SQRT2;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            const luma = 0.2126 * src[i] + 0.7152 * src[i + 1] + 0.0722 * src[i + 2];
            const u = x * cos - y * sin;
            const v = x * sin + y * cos;
            const du = (((u % cell) + cell) % cell) - half;
            const dv = (((v % cell) + cell) % cell) - half;
            const distance = Math.hypot(du, dv);
            const radius = (1 - luma / 255) * maxDistance;
            const value = distance < radius ? 0 : 255;
            dest[i] = value;
            dest[i + 1] = value;
            dest[i + 2] = value;
            dest[i + 3] = src[i + 3];
        }
    }

    return asArrayBuffer(dest);
}

async function exportWithCanvasFilter(job: Extract<ImageJob, { op: "export" }>): Promise<{
    pixels: ArrayBuffer;
    encoded: ArrayBuffer;
    mimeType: string;
} | null> {
    if (typeof OffscreenCanvas === "undefined" || !job.filter) return null;
    const src = new OffscreenCanvas(job.width, job.height);
    const sourceCtx = src.getContext("2d");
    if (!sourceCtx) return null;
    sourceCtx.putImageData(new ImageData(new Uint8ClampedArray(copyBuffer(job.pixels)), job.width, job.height), 0, 0);

    const dest = new OffscreenCanvas(job.width, job.height);
    const destCtx = dest.getContext("2d");
    if (!destCtx) return null;
    destCtx.filter = job.filter;
    destCtx.drawImage(src, 0, 0);

    const mimeType = job.format === "png" ? "image/png" : "image/jpeg";
    const blob = await dest.convertToBlob({
        type: mimeType,
        quality: job.format === "jpeg" ? job.quality : undefined,
    });
    const baked = destCtx.getImageData(0, 0, job.width, job.height);
    return { pixels: asArrayBuffer(baked.data), encoded: await blob.arrayBuffer(), mimeType };
}

export async function encodePixels(
    width: number,
    height: number,
    pixels: ArrayBuffer,
    format: ImageExportFormat,
    quality: number
): Promise<{ encoded: ArrayBuffer; mimeType: string } | null> {
    if (typeof OffscreenCanvas === "undefined") return null;
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const imageData = new ImageData(new Uint8ClampedArray(copyBuffer(pixels)), width, height);
    ctx.putImageData(imageData, 0, 0);
    const mimeType = format === "png" ? "image/png" : "image/jpeg";
    const blob = await canvas.convertToBlob({
        type: mimeType,
        quality: format === "jpeg" ? quality : undefined,
    });
    return { encoded: await blob.arrayBuffer(), mimeType };
}

export async function applyImageJob(job: ImageJob, ctx: WorkerHandlerContext): Promise<ImageJobResult> {
    switch (job.op) {
        case "applyAdjustments": {
            const pixels = applyAdjustments(job.width, job.height, job.pixels, job.adjustments, ctx);
            return { width: job.width, height: job.height, pixels };
        }
        case "rotate90": {
            const rotated = rotate90(job.width, job.height, job.pixels, job.clockwise, ctx);
            return rotated;
        }
        case "flip": {
            const pixels = flipPixels(job.width, job.height, job.pixels, job.horizontal, ctx);
            return { width: job.width, height: job.height, pixels };
        }
        case "crop": {
            return cropPixels(job.width, job.height, job.pixels, job.rect, ctx);
        }
        case "resize": {
            return resizePixels(job.width, job.height, job.pixels, job.targetWidth, job.targetHeight, ctx);
        }
        case "export": {
            ctx.reportProgress(0.1, "Applying filters…", "filters");
            const filtered = await exportWithCanvasFilter(job);
            if (filtered) {
                ctx.reportProgress(1, "Exported.", "encode");
                return {
                    width: job.width,
                    height: job.height,
                    pixels: filtered.pixels,
                    encoded: filtered.encoded,
                    mimeType: filtered.mimeType,
                };
            }
            const pixels = applyAdjustments(job.width, job.height, job.pixels, job.adjustments, ctx);
            ctx.reportProgress(0.95, "Encoding…", "encode");
            const encoded = await encodePixels(job.width, job.height, pixels, job.format, job.quality);
            ctx.reportProgress(1, "Exported.", "encode");
            return {
                width: job.width,
                height: job.height,
                pixels,
                encoded: encoded?.encoded,
                mimeType: encoded?.mimeType,
            };
        }
        case "halftone": {
            const { width, height, pixels, size = 4, angle = 45 } = job;
            const output = halftonePixels(width, height, pixels, size, angle);
            ctx?.reportProgress(1, "Halftone applied.", "filters");
            return { width, height, pixels: output };
        }
        case "filter": {
            ctx?.reportProgress(0.1, "Applying filter…", "filters");
            const out = applyFilter(job.filter, { width: job.width, height: job.height, pixels: pixelsOf(job.pixels) }, job.params);
            ctx?.reportProgress(1, "Filter applied.", "filters");
            return { width: out.width, height: out.height, pixels: asArrayBuffer(out.pixels) };
        }
    }
}
