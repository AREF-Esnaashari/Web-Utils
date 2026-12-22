/** GIF decoder plus the GIF file tools: make, convert, extract frames, change speed, resize and caption. */

import { zipSync } from "fflate";
import { framesToGif } from "@/lib/video/gif";

export interface GifInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface GifResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

export interface DecodedGif {
    width: number;
    height: number;
    loop: number | null;
    frames: { rgba: Uint8ClampedArray; delayCs: number }[];
}

type Fields = Record<string, string>;
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "image";
const GIF_MIME = "image/gif";

function lzwDecode(data: Uint8Array, minCode: number, pixelCount: number): Uint8Array {
    const out = new Uint8Array(pixelCount);
    const clear = 1 << minCode, eoi = clear + 1;
    const prefix = new Uint16Array(4096), suffix = new Uint8Array(4096), first = new Uint8Array(4096), len = new Uint16Array(4096);
    for (let i = 0; i < clear; i++) {
        suffix[i] = i;
        first[i] = i;
        len[i] = 1;
    }
    let size = minCode + 1, next = eoi + 1, prev = -1, op = 0, bits = 0, acc = 0;
    const stack = new Uint8Array(4097);
    for (let i = 0; i < data.length && op < pixelCount; i++) {
        acc |= data[i] << bits;
        bits += 8;
        while (bits >= size && op < pixelCount) {
            const code = acc & ((1 << size) - 1);
            acc >>>= size;
            bits -= size;
            if (code === clear) {
                size = minCode + 1;
                next = eoi + 1;
                prev = -1;
                continue;
            }
            if (code === eoi) return out;
            let c = code;
            let sp = 0;
            if (code >= next) {
                if (prev < 0) return out;
                stack[sp++] = first[prev];
                c = prev;
            }
            while (c >= clear) {
                stack[sp++] = suffix[c];
                c = prefix[c];
            }
            stack[sp++] = c;
            const f = c;
            while (sp && op < pixelCount) out[op++] = stack[--sp];
            if (prev >= 0 && next < 4096) {
                prefix[next] = prev;
                suffix[next] = f;
                first[next] = first[prev];
                len[next] = len[prev] + 1;
                next++;
                if (next === 1 << size && size < 12) size++;
            }
            prev = code;
        }
    }
    return out;
}

/** Decode every frame of a GIF into full-canvas RGBA, applying disposal and transparency. */
export function decodeGif(bytes: Uint8Array, maxFrames = 600): DecodedGif {
    const sig = String.fromCharCode(...bytes.subarray(0, 6));
    if (sig !== "GIF87a" && sig !== "GIF89a") throw new Error("This file is not a GIF.");
    const u16 = (o: number) => bytes[o] | (bytes[o + 1] << 8);
    const width = u16(6), height = u16(8), flags = bytes[10];
    if (width * height > 25_000_000) throw new Error("The GIF is too large to process here.");
    let o = 13;
    let global: Uint8Array | null = null;
    if (flags & 0x80) {
        const n = 3 * (1 << ((flags & 7) + 1));
        global = bytes.subarray(o, o + n);
        o += n;
    }
    const canvas = new Uint8ClampedArray(width * height * 4);
    const frames: DecodedGif["frames"] = [];
    let delay = 10, transparent = -1, disposal = 0, loop: number | null = null;
    while (o < bytes.length && frames.length < maxFrames) {
        const b = bytes[o++];
        if (b === 0x3b) break;
        if (b === 0x21) {
            const label = bytes[o++];
            if (label === 0xf9 && bytes[o] >= 4) {
                const pf = bytes[o + 1];
                disposal = (pf >> 2) & 7;
                delay = u16(o + 2);
                transparent = pf & 1 ? bytes[o + 4] : -1;
            } else if (label === 0xff && String.fromCharCode(...bytes.subarray(o + 1, o + 12)) === "NETSCAPE2.0") loop = u16(o + 14);
            while (o < bytes.length && bytes[o]) o += bytes[o] + 1;
            o++;
            continue;
        }
        if (b !== 0x2c) throw new Error("The GIF data is damaged.");
        const fx = u16(o), fy = u16(o + 2), fw = u16(o + 4), fh = u16(o + 6), lf = bytes[o + 8];
        o += 9;
        let palette = global;
        if (lf & 0x80) {
            const n = 3 * (1 << ((lf & 7) + 1));
            palette = bytes.subarray(o, o + n);
            o += n;
        }
        if (!palette) throw new Error("The GIF has no colour table.");
        const minCode = bytes[o++];
        const chunks: Uint8Array[] = [];
        let total = 0;
        while (o < bytes.length && bytes[o]) {
            const n = bytes[o];
            chunks.push(bytes.subarray(o + 1, o + 1 + n));
            total += n;
            o += n + 1;
        }
        o++;
        const data = new Uint8Array(total);
        let p = 0;
        for (const c of chunks) {
            data.set(c, p);
            p += c.length;
        }
        const idx = lzwDecode(data, minCode, fw * fh);
        const before = disposal === 3 ? canvas.slice() : null;
        const rows: number[] = [];
        if (lf & 0x40) for (const [start, step] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = start; y < fh; y += step) rows.push(y);
        else for (let y = 0; y < fh; y++) rows.push(y);
        rows.forEach((y, r) => {
            const cy = fy + y;
            if (cy >= height) return;
            for (let x = 0; x < fw; x++) {
                const cx = fx + x;
                if (cx >= width) continue;
                const ci = idx[r * fw + x];
                if (ci === transparent) continue;
                const d = (cy * width + cx) * 4;
                canvas[d] = palette![ci * 3];
                canvas[d + 1] = palette![ci * 3 + 1];
                canvas[d + 2] = palette![ci * 3 + 2];
                canvas[d + 3] = 255;
            }
        });
        frames.push({ rgba: canvas.slice(), delayCs: delay });
        if (disposal === 2) for (let y = fy; y < Math.min(height, fy + fh); y++) canvas.fill(0, (y * width + fx) * 4, (y * width + Math.min(width, fx + fw)) * 4);
        else if (disposal === 3 && before) canvas.set(before);
        delay = 10;
        transparent = -1;
        disposal = 0;
    }
    if (!frames.length) throw new Error("The GIF has no frames.");
    return { width, height, loop, frames };
}

/** Scale every frame delay in place without re-encoding (lossless speed change). */
export function changeGifSpeed(bytes: Uint8Array, factor: number, minDelayCs = 2): { bytes: Uint8Array; frames: number } {
    if (!(factor > 0)) throw new Error("Speed must be above zero.");
    const out = bytes.slice();
    const sig = String.fromCharCode(...out.subarray(0, 6));
    if (sig !== "GIF87a" && sig !== "GIF89a") throw new Error("This file is not a GIF.");
    let o = 13;
    if (out[10] & 0x80) o += 3 * (1 << ((out[10] & 7) + 1));
    let frames = 0;
    while (o < out.length) {
        const b = out[o++];
        if (b === 0x3b) break;
        if (b === 0x21) {
            const label = out[o++];
            if (label === 0xf9) {
                const d = out[o + 2] | (out[o + 3] << 8);
                const nd = Math.max(minDelayCs, Math.min(65535, Math.round((d || 10) / factor)));
                out[o + 2] = nd & 255;
                out[o + 3] = nd >> 8;
                frames++;
            }
            while (o < out.length && out[o]) o += out[o] + 1;
            o++;
        } else if (b === 0x2c) {
            const lf = out[o + 8];
            o += 9;
            if (lf & 0x80) o += 3 * (1 << ((lf & 7) + 1));
            o++;
            while (o < out.length && out[o]) o += out[o] + 1;
            o++;
        } else throw new Error("The GIF data is damaged.");
    }
    return { bytes: out, frames };
}

function resizeRgba(src: Uint8ClampedArray, w: number, h: number, tw: number, th: number): Uint8ClampedArray {
    const out = new Uint8ClampedArray(tw * th * 4);
    const sx = w / tw, sy = h / th;
    for (let y = 0; y < th; y++) {
        const y0 = Math.floor(y * sy), y1 = Math.max(y0 + 1, Math.floor((y + 1) * sy));
        for (let x = 0; x < tw; x++) {
            const x0 = Math.floor(x * sx), x1 = Math.max(x0 + 1, Math.floor((x + 1) * sx));
            let r = 0, g = 0, b = 0, a = 0, n = 0;
            for (let yy = y0; yy < Math.min(h, y1); yy++)
                for (let xx = x0; xx < Math.min(w, x1); xx++) {
                    const i = (yy * w + xx) * 4;
                    r += src[i];
                    g += src[i + 1];
                    b += src[i + 2];
                    a += src[i + 3];
                    n++;
                }
            const o = (y * tw + x) * 4;
            out.set([r / n, g / n, b / n, a / n], o);
        }
    }
    return out;
}

/** Flatten transparency onto a colour; the shared encoder has no transparent index. */
function flatten(rgba: Uint8ClampedArray, bg: [number, number, number]): Uint8ClampedArray<ArrayBuffer> {
    const out = new Uint8ClampedArray(rgba.length);
    for (let i = 0; i < rgba.length; i += 4) {
        const a = rgba[i + 3] / 255;
        out[i] = rgba[i] * a + bg[0] * (1 - a);
        out[i + 1] = rgba[i + 1] * a + bg[1] * (1 - a);
        out[i + 2] = rgba[i + 2] * a + bg[2] * (1 - a);
        out[i + 3] = 255;
    }
    return out;
}

const hex = (h: string | undefined): [number, number, number] => {
    const m = /^#?([0-9a-f]{6})$/i.exec(h ?? "");
    const v = m ? parseInt(m[1], 16) : 0xffffff;
    return [v >> 16, (v >> 8) & 255, v & 255];
};

/** Resize (keeping aspect), drop frames and limit colours, then re-encode. */
export function optimizeGif(bytes: Uint8Array, opts: { width?: number; skip?: number; colors?: number; background?: string } = {}): { bytes: Uint8Array; width: number; height: number; frames: number } {
    const gif = decodeGif(bytes);
    const tw = opts.width && opts.width < gif.width ? Math.max(1, Math.round(opts.width)) : gif.width;
    const th = Math.max(1, Math.round((tw / gif.width) * gif.height));
    const skip = Math.max(1, Math.round(opts.skip ?? 1));
    const kept: { rgba: Uint8ClampedArray; delayCs: number }[] = [];
    gif.frames.forEach((f, i) => {
        if (i % skip === 0) kept.push({ rgba: f.rgba, delayCs: f.delayCs });
        else kept[kept.length - 1].delayCs += f.delayCs;
    });
    const bg = hex(opts.background);
    const frames = kept.map((f) => flatten(tw === gif.width ? f.rgba : resizeRgba(f.rgba, gif.width, gif.height, tw, th), bg));
    const out = framesToGif(frames, tw, th, kept.map((f) => f.delayCs), { maxColors: Math.max(2, Math.min(256, opts.colors ?? 256)), loop: gif.loop ?? 0 });
    return { bytes: out.bytes, width: tw, height: th, frames: frames.length };
}

/* ---------- browser helpers ---------- */

async function decodeImage(f: GifInput): Promise<ImageBitmap> {
    try {
        return await createImageBitmap(new Blob([f.bytes as BlobPart], { type: f.type || "image/png" }));
    } catch {
        throw new Error(`${f.name} is not an image this browser can open.`);
    }
}

function drawFrame(bitmap: ImageBitmap, w: number, h: number, fit: string, bg: string): Uint8ClampedArray {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const k = fit === "cover" ? Math.max(w / bitmap.width, h / bitmap.height) : Math.min(w / bitmap.width, h / bitmap.height);
    ctx.drawImage(bitmap, (w - bitmap.width * k) / 2, (h - bitmap.height * k) / 2, bitmap.width * k, bitmap.height * k);
    return ctx.getImageData(0, 0, w, h).data;
}

const gifFile = (name: string, bytes: Uint8Array) => ({ name, bytes, mime: GIF_MIME });

export async function imagesToGif(files: GifInput[], fields: Fields = {}): Promise<GifResult> {
    const images = files.filter((f) => !/\.gif$/i.test(f.name) || files.length === 1);
    if (!images.length) throw new Error("Choose images in the order they should play.");
    const bitmaps = await Promise.all(images.map(decodeImage));
    try {
        const width = Math.max(16, Math.min(1200, Number(fields.width) || Math.min(600, bitmaps[0].width)));
        const height = Math.max(16, Math.round((width / bitmaps[0].width) * bitmaps[0].height));
        const delay = Math.max(2, Math.round((Number(fields.delay) || 500) / 10));
        const bg = /^#[0-9a-f]{6}$/i.test(fields.background ?? "") ? fields.background : "#ffffff";
        const frames = bitmaps.map((b) => drawFrame(b, width, height, fields.fit || "contain", bg));
        const loop = fields.loop === "once" ? -1 : 0;
        const out = framesToGif(frames, width, height, frames.map(() => delay), { maxColors: Number(fields.colors) || 256, loop });
        return { text: `${frames.length} frames, ${width} × ${height}, ${delay * 10} ms each, ${out.paletteSize} colours: ${(out.bytes.length / 1024).toFixed(1)} KB.`, files: [gifFile(`${stem(images[0].name)}-animated.gif`, out.bytes)] };
    } finally {
        bitmaps.forEach((b) => b.close());
    }
}

/** One still GIF per image (JPG/PNG to GIF converters). */
export async function imageToGif(files: GifInput[], fields: Fields = {}): Promise<GifResult> {
    if (!files.length) throw new Error("Choose one or more images.");
    const out: NonNullable<GifResult["files"]> = [];
    for (const f of files) {
        const b = await decodeImage(f);
        try {
            const frame = drawFrame(b, b.width, b.height, "contain", /^#[0-9a-f]{6}$/i.test(fields.background ?? "") ? fields.background : "#ffffff");
            out.push(gifFile(`${stem(f.name)}.gif`, framesToGif([frame], b.width, b.height, [0], { maxColors: Number(fields.colors) || 256, loop: -1 }).bytes));
        } finally {
            b.close();
        }
    }
    return { text: out.map((f) => `${f.name}: ${(f.bytes.length / 1024).toFixed(1)} KB`).join("\n"), files: out };
}

async function rgbaToPng(rgba: Uint8ClampedArray, w: number, h: number): Promise<Uint8Array> {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
    if (!blob) throw new Error("This browser cannot export PNG.");
    return new Uint8Array(await blob.arrayBuffer());
}

function one(files: GifInput[]): GifInput {
    const f = files.find((x) => /\.gif$/i.test(x.name) || x.type === GIF_MIME) ?? files[0];
    if (!f) throw new Error("Choose a GIF file.");
    return f;
}

export async function gifFrames(files: GifInput[]): Promise<GifResult> {
    const f = one(files);
    const gif = decodeGif(f.bytes);
    const pngs: Record<string, Uint8Array> = {};
    for (const [i, fr] of gif.frames.entries()) pngs[`${stem(f.name)}-${String(i + 1).padStart(3, "0")}.png`] = await rgbaToPng(fr.rgba, gif.width, gif.height);
    const names = Object.keys(pngs);
    const total = gif.frames.reduce((s, x) => s + x.delayCs, 0) * 10;
    return {
        text: `${gif.frames.length} frames, ${gif.width} × ${gif.height}, ${(total / 1000).toFixed(2)} s, loop: ${gif.loop === null ? "plays once" : gif.loop === 0 ? "forever" : `${gif.loop} times`}.\nDelays (ms): ${gif.frames.map((x) => x.delayCs * 10).join(", ")}`,
        files: names.length <= 12 ? names.map((n) => ({ name: n, bytes: pngs[n], mime: "image/png" })) : [{ name: `${stem(f.name)}-frames.zip`, bytes: zipSync(pngs, { level: 0 }), mime: "application/zip" }],
    };
}

export async function gifSpeed(files: GifInput[], fields: Fields = {}): Promise<GifResult> {
    const f = one(files);
    const factor = (Number(fields.speed) || 200) / 100;
    const { bytes, frames } = changeGifSpeed(f.bytes, factor);
    return { text: `${frames} frame delays scaled by ${factor}×. The image data is unchanged, so quality is identical.${factor > 1 ? " Browsers slow down delays under 20 ms, so very fast GIFs may cap out." : ""}`, files: [gifFile(`${stem(f.name)}-${Math.round(factor * 100)}pct.gif`, bytes)] };
}

export async function gifResize(files: GifInput[], fields: Fields = {}): Promise<GifResult> {
    const f = one(files);
    const out = optimizeGif(f.bytes, { width: Number(fields.width) || undefined, skip: Number(fields.skip) || 1, colors: Number(fields.colors) || 256, background: fields.background });
    return { text: `${out.width} × ${out.height}, ${out.frames} frames: ${(f.bytes.length / 1024).toFixed(1)} KB → ${(out.bytes.length / 1024).toFixed(1)} KB.`, files: [gifFile(`${stem(f.name)}-optimized.gif`, out.bytes)] };
}

export async function gifCaption(files: GifInput[], fields: Fields = {}): Promise<GifResult> {
    const f = one(files);
    const text = (fields.text ?? "").trim();
    if (!text) throw new Error("Type the caption.");
    const gif = decodeGif(f.bytes);
    const canvas = document.createElement("canvas");
    canvas.width = gif.width;
    canvas.height = gif.height;
    const ctx = canvas.getContext("2d")!;
    const size = Math.max(10, Math.round(gif.height * (Number(fields.size) || 12) / 100));
    const pos = fields.position || "bottom";
    const bg = hex(fields.background);
    const frames = gif.frames.map((fr) => {
        ctx.putImageData(new ImageData(new Uint8ClampedArray(flatten(fr.rgba, bg)), gif.width, gif.height), 0, 0);
        ctx.font = `bold ${size}px Impact, "Arial Black", system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = pos === "top" ? "top" : pos === "middle" ? "middle" : "bottom";
        const y = pos === "top" ? gif.height * 0.04 : pos === "middle" ? gif.height / 2 : gif.height * 0.96;
        ctx.lineWidth = Math.max(2, size / 7);
        ctx.strokeStyle = "#000000";
        ctx.lineJoin = "round";
        ctx.strokeText(fields.upper === "no" ? text : text.toUpperCase(), gif.width / 2, y, gif.width * 0.95);
        ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(fields.color ?? "") ? fields.color : "#ffffff";
        ctx.fillText(fields.upper === "no" ? text : text.toUpperCase(), gif.width / 2, y, gif.width * 0.95);
        return ctx.getImageData(0, 0, gif.width, gif.height).data;
    });
    const out = framesToGif(frames, gif.width, gif.height, gif.frames.map((x) => x.delayCs), { loop: gif.loop ?? 0 });
    return { text: `Captioned ${frames.length} frames.`, files: [gifFile(`${stem(f.name)}-caption.gif`, out.bytes)] };
}
