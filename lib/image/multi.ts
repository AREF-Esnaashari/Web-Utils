/**
 * Image file tools that take one or many images and return files: stitching,
 * batch edits, splitting, collages, overlays, text, size targets, DPI, app icons,
 * passport photos and LSB steganography. Canvas work runs in the browser; the
 * byte-level helpers (DPI, steganography payloads, layout maths) are pure.
 */

import { zipSync } from "fflate";
import { applyFilter, type FilterParams, type RgbaImage } from "./filters";
import { buildIco } from "./frames";

export interface ImgInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface ImgResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
type Fmt = "png" | "jpeg" | "webp";

const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "image";
const EXT: Record<Fmt, string> = { png: "png", jpeg: "jpg", webp: "webp" };
const num = (f: Fields, k: string, d: number) => {
    const v = Number(f[k]);
    return f[k] !== undefined && f[k] !== "" && Number.isFinite(v) ? v : d;
};
const color = (v: string | undefined, d: string) => (/^#[0-9a-f]{6}$/i.test(v ?? "") ? (v as string) : d);
const fmtOf = (f: Fields, fallback: Fmt = "png"): Fmt => (["png", "jpeg", "webp"].includes(f.format) ? (f.format as Fmt) : fallback);

/* ---------- browser canvas helpers ---------- */

async function bitmap(f: ImgInput): Promise<ImageBitmap> {
    try {
        return await createImageBitmap(new Blob([f.bytes as BlobPart], { type: f.type || "image/png" }), { imageOrientation: "from-image" });
    } catch {
        throw new Error(`${f.name} is not an image this browser can open.`);
    }
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
    if (w * h > 60_000_000) throw new Error("The result would be larger than 60 megapixels; use smaller images or settings.");
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return [c, c.getContext("2d")!];
}

async function encode(c: HTMLCanvasElement, fmt: Fmt, quality = 0.9): Promise<Uint8Array> {
    let src = c;
    if (fmt === "jpeg") {
        const [flat, ctx] = canvas(c.width, c.height);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(c, 0, 0);
        src = flat;
    }
    const blob = await new Promise<Blob | null>((ok) => src.toBlob(ok, `image/${fmt}`, fmt === "png" ? undefined : quality));
    if (!blob || blob.type !== `image/${fmt}`) throw new Error(`This browser cannot export ${fmt.toUpperCase()}.`);
    return new Uint8Array(await blob.arrayBuffer());
}

function toRgba(b: ImageBitmap | HTMLCanvasElement): RgbaImage {
    const [c, ctx] = canvas(b.width, b.height);
    ctx.drawImage(b, 0, 0);
    return { width: c.width, height: c.height, pixels: ctx.getImageData(0, 0, c.width, c.height).data };
}

function fromRgba(img: RgbaImage): HTMLCanvasElement {
    const [c, ctx] = canvas(img.width, img.height);
    ctx.putImageData(new ImageData(new Uint8ClampedArray(img.pixels), img.width, img.height), 0, 0);
    return c;
}

const out = (name: string, bytes: Uint8Array, fmt: Fmt) => ({ name: `${name}.${EXT[fmt]}`, bytes, mime: `image/${fmt}` });

/** Up to 12 files are returned directly; more go into a ZIP. */
function bundle(files: NonNullable<ImgResult["files"]>, zipName: string): NonNullable<ImgResult["files"]> {
    if (files.length <= 12) return files;
    return [{ name: zipName, bytes: zipSync(Object.fromEntries(files.map((f) => [f.name, f.bytes])), { level: 0 }), mime: "application/zip" }];
}

async function withBitmaps<T>(files: ImgInput[], fn: (b: ImageBitmap[]) => Promise<T>): Promise<T> {
    if (!files.length) throw new Error("Choose one or more images.");
    const bs = await Promise.all(files.map(bitmap));
    try {
        return await fn(bs);
    } finally {
        bs.forEach((b) => b.close());
    }
}

/* ---------- stitching, collages and contact sheets ---------- */

export async function stitchImages(files: ImgInput[], fields: Fields = {}, direction: "vertical" | "horizontal" = "vertical"): Promise<ImgResult> {
    if (files.length < 2) throw new Error("Choose at least two images; they are joined in the order chosen.");
    return withBitmaps(files, async (bs) => {
        const gap = Math.max(0, num(fields, "gap", 0));
        const match = fields.match !== "no";
        const vertical = direction === "vertical";
        const side = vertical ? Math.max(...bs.map((b) => b.width)) : Math.max(...bs.map((b) => b.height));
        const dims = bs.map((b) => {
            const k = match ? side / (vertical ? b.width : b.height) : 1;
            return [b.width * k, b.height * k] as const;
        });
        const W = vertical ? side : dims.reduce((s, d) => s + d[0], 0) + gap * (bs.length - 1);
        const H = vertical ? dims.reduce((s, d) => s + d[1], 0) + gap * (bs.length - 1) : side;
        const [c, ctx] = canvas(W, H);
        ctx.fillStyle = color(fields.background, "#ffffff");
        if (fields.transparent !== "yes") ctx.fillRect(0, 0, W, H);
        let pos = 0;
        bs.forEach((b, i) => {
            const [w, h] = dims[i];
            if (vertical) ctx.drawImage(b, (W - w) / 2, pos, w, h);
            else ctx.drawImage(b, pos, (H - h) / 2, w, h);
            pos += (vertical ? h : w) + gap;
        });
        const fmt = fmtOf(fields);
        return { text: `${bs.length} images → ${c.width} × ${c.height}`, files: [out(`stitched-${direction}`, await encode(c, fmt), fmt)] };
    });
}

export const stitchVertical = (f: ImgInput[], x: Fields) => stitchImages(f, x, "vertical");
export const stitchHorizontal = (f: ImgInput[], x: Fields) => stitchImages(f, x, "horizontal");

/** Grid cell rectangles for a collage: rows × cols cells inside W × H with a gap. */
export function gridCells(n: number, W: number, H: number, gap: number, cols?: number): { x: number; y: number; w: number; h: number }[] {
    const c = Math.max(1, cols ?? Math.ceil(Math.sqrt(n)));
    const r = Math.ceil(n / c);
    const cw = (W - gap * (c + 1)) / c, ch = (H - gap * (r + 1)) / r;
    if (cw < 1 || ch < 1) throw new Error("The gap is too large for this size.");
    return Array.from({ length: n }, (_, i) => ({ x: gap + (i % c) * (cw + gap), y: gap + Math.floor(i / c) * (ch + gap), w: cw, h: ch }));
}

function drawCover(ctx: CanvasRenderingContext2D, b: ImageBitmap, x: number, y: number, w: number, h: number, fit = "cover") {
    const k = fit === "cover" ? Math.max(w / b.width, h / b.height) : Math.min(w / b.width, h / b.height);
    const dw = b.width * k, dh = b.height * k;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(b, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
}

export async function photoCollage(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    if (files.length < 2) throw new Error("Choose at least two photos.");
    return withBitmaps(files.slice(0, 36), async (bs) => {
        const [W, H] = (fields.size || "1600x1600").split("x").map(Number);
        const gap = Math.max(0, num(fields, "gap", 12));
        const cols = num(fields, "columns", 0) || undefined;
        const [c, ctx] = canvas(W, H);
        ctx.fillStyle = color(fields.background, "#ffffff");
        ctx.fillRect(0, 0, W, H);
        const radius = Math.max(0, num(fields, "radius", 0));
        gridCells(bs.length, W, H, gap, cols).forEach((cell, i) => {
            ctx.save();
            if (radius) {
                ctx.beginPath();
                ctx.roundRect(cell.x, cell.y, cell.w, cell.h, radius);
                ctx.clip();
            }
            drawCover(ctx, bs[i], cell.x, cell.y, cell.w, cell.h, fields.fit || "cover");
            ctx.restore();
        });
        const fmt = fmtOf(fields, "jpeg");
        return { text: `${bs.length} photos in a ${W} × ${H} collage.`, files: [out("collage", await encode(c, fmt, 0.92), fmt)] };
    });
}

export async function contactSheet(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    return withBitmaps(files.slice(0, 200), async (bs) => {
        const cols = Math.max(1, Math.min(12, num(fields, "columns", 5)));
        const tile = Math.max(60, Math.min(600, num(fields, "tile", 240)));
        const label = 22, gap = 10;
        const rows = Math.ceil(bs.length / cols);
        const W = cols * tile + (cols + 1) * gap, H = rows * (tile + label) + (rows + 1) * gap;
        const [c, ctx] = canvas(W, H);
        ctx.fillStyle = color(fields.background, "#ffffff");
        ctx.fillRect(0, 0, W, H);
        ctx.font = "12px system-ui, sans-serif";
        ctx.textAlign = "center";
        bs.forEach((b, i) => {
            const x = gap + (i % cols) * (tile + gap), y = gap + Math.floor(i / cols) * (tile + label + gap);
            drawCover(ctx, b, x, y, tile, tile, "contain");
            ctx.fillStyle = "#333333";
            const name = files[i].name.length > 32 ? `${files[i].name.slice(0, 29)}…` : files[i].name;
            ctx.fillText(name, x + tile / 2, y + tile + 15, tile);
        });
        const fmt = fmtOf(fields, "jpeg");
        return { text: `${bs.length} images on a ${W} × ${H} sheet.`, files: [out("contact-sheet", await encode(c, fmt, 0.9), fmt)] };
    });
}

/* ---------- splitting ---------- */

export async function splitImage(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        const cols = Math.max(1, Math.min(20, num(fields, "columns", 3)));
        const rows = Math.max(1, Math.min(20, num(fields, "rows", 3)));
        const overlap = Math.max(0, num(fields, "overlap", 0)) / 100;
        const fmt = fmtOf(fields);
        const tw = b.width / cols, th = b.height / rows;
        const ox = tw * overlap, oy = th * overlap;
        const pieces: NonNullable<ImgResult["files"]> = [];
        for (let r = 0; r < rows; r++)
            for (let c2 = 0; c2 < cols; c2++) {
                const x = Math.max(0, c2 * tw - ox), y = Math.max(0, r * th - oy);
                const w = Math.min(b.width - x, tw + ox * (c2 ? 2 : 1)), h = Math.min(b.height - y, th + oy * (r ? 2 : 1));
                const [cv, ctx] = canvas(w, h);
                ctx.drawImage(b, x, y, w, h, 0, 0, w, h);
                pieces.push(out(`${stem(files[0].name)}-r${r + 1}-c${c2 + 1}`, await encode(cv, fmt), fmt));
            }
        return { text: `${rows} × ${cols} = ${pieces.length} tiles of about ${Math.round(tw)} × ${Math.round(th)} px.${overlap ? ` ${Math.round(overlap * 100)}% overlap for gluing.` : ""}`, files: bundle(pieces, `${stem(files[0].name)}-tiles.zip`) };
    });
}

/* ---------- batch ---------- */

async function batch(files: ImgInput[], fields: Fields, op: (b: ImageBitmap, f: ImgInput) => HTMLCanvasElement | Promise<HTMLCanvasElement>, suffix: string, fmtDefault?: Fmt): Promise<ImgResult> {
    if (!files.length) throw new Error("Choose one or more images.");
    const results: NonNullable<ImgResult["files"]> = [];
    const lines: string[] = [];
    let before = 0, after = 0;
    for (const f of files) {
        const b = await bitmap(f);
        try {
            const c = await op(b, f);
            const fmt = fields.format === "keep" || !fields.format ? fmtDefault ?? (/png/i.test(f.type ?? f.name) ? "png" : /webp/i.test(f.type ?? f.name) ? "webp" : "jpeg") : fmtOf(fields);
            const bytes = await encode(c, fmt, num(fields, "quality", 85) / 100);
            results.push(out(`${stem(f.name)}${suffix}`, bytes, fmt));
            before += f.bytes.length;
            after += bytes.length;
            lines.push(`${f.name}: ${b.width}×${b.height} → ${c.width}×${c.height}, ${(f.bytes.length / 1024).toFixed(0)} → ${(bytes.length / 1024).toFixed(0)} KB`);
        } finally {
            b.close();
        }
    }
    lines.push("", `Total: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
    return { text: lines.join("\n"), files: bundle(results, `images${suffix || "-converted"}.zip`) };
}

function scaled(b: ImageBitmap, w: number, h: number): HTMLCanvasElement {
    const [c, ctx] = canvas(w, h);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(b, 0, 0, w, h);
    return c;
}

export function fitSize(w: number, h: number, fields: Fields): [number, number] {
    const mode = fields.mode || "max";
    if (mode === "percent") {
        const k = Math.max(1, Math.min(400, num(fields, "percent", 50))) / 100;
        return [Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))];
    }
    if (mode === "exact") {
        const tw = num(fields, "width", 0), th = num(fields, "height", 0);
        if (tw <= 0 && th <= 0) throw new Error("Enter a width, a height or both.");
        return [Math.round(tw > 0 ? tw : (w * th) / h), Math.round(th > 0 ? th : (h * tw) / w)];
    }
    const m = Math.max(1, num(fields, "maxSide", 1600));
    const k = Math.min(1, m / Math.max(w, h));
    return [Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))];
}

export const batchResize = (files: ImgInput[], fields: Fields = {}) => batch(files, fields, (b) => scaled(b, ...fitSize(b.width, b.height, fields)), "-resized");
export const batchConvert = (files: ImgInput[], fields: Fields = {}) => batch(files, { format: "webp", ...fields }, (b) => scaled(b, b.width, b.height), "");
export const batchCompress = (files: ImgInput[], fields: Fields = {}) =>
    batch(files, { format: "jpeg", quality: "75", ...fields }, (b) => scaled(b, ...fitSize(b.width, b.height, { mode: "max", maxSide: fields.maxSide || "4096" })), "-compressed");

export const batchRotate = (files: ImgInput[], fields: Fields = {}) =>
    batch(files, fields, (b) => {
        const turns = ((Math.round(num(fields, "degrees", 90) / 90) % 4) + 4) % 4;
        const [c, ctx] = canvas(turns % 2 ? b.height : b.width, turns % 2 ? b.width : b.height);
        ctx.translate(c.width / 2, c.height / 2);
        ctx.rotate((turns * Math.PI) / 2);
        ctx.scale(fields.flip === "horizontal" ? -1 : 1, fields.flip === "vertical" ? -1 : 1);
        ctx.drawImage(b, -b.width / 2, -b.height / 2);
        return c;
    }, "-rotated");

export const batchCropRatio = (files: ImgInput[], fields: Fields = {}) => batch(files, fields, (b) => fromRgba(applyFilter("crop-ratio", toRgba(b), { ratio: fields.ratio || "1:1", position: fields.position || "center" })), "-cropped");

/** Run any pixel filter over many images. */
export const batchTransform = (files: ImgInput[], fields: Fields = {}) =>
    batch(files, fields, (b) => {
        let img = toRgba(b);
        const steps = (fields.steps || "").split(/\r?\n|;/).map((s) => s.trim()).filter(Boolean);
        if (!steps.length) throw new Error("Add at least one step, for example: grayscale, or resize maxSide=800.");
        for (const step of steps) {
            const [name, ...args] = step.split(/\s+/);
            const params: FilterParams = Object.fromEntries(args.map((a) => a.split("=")).map(([k, v]) => [k, /^-?\d+(\.\d+)?$/.test(v ?? "") ? Number(v) : (v ?? true)]));
            if (name === "resize" && !params.mode) params.mode = "max";
            try {
                img = applyFilter(name as Parameters<typeof applyFilter>[0], img, params);
            } catch (e) {
                throw new Error(`Step "${step}": ${(e as Error).message.includes("Unknown") ? `unknown filter ${name}` : (e as Error).message}`);
            }
        }
        return fromRgba(img);
    }, "-edited");

/* ---------- target file size ---------- */

export async function compressToSize(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    const targetKb = num(fields, "targetKb", 200);
    if (targetKb < 5) throw new Error("Use a target of at least 5 KB.");
    const fmt: Fmt = fields.format === "webp" ? "webp" : "jpeg";
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        let w = b.width, h = b.height, best: Uint8Array | null = null, q = 0.92;
        for (let shrink = 0; shrink < 8 && !best; shrink++) {
            const c = scaled(b, w, h);
            let lo = 0.3, hi = 0.95, found: Uint8Array | null = null;
            for (let i = 0; i < 7; i++) {
                const mid = (lo + hi) / 2;
                const bytes = await encode(c, fmt, mid);
                if (bytes.length <= targetKb * 1024) {
                    found = bytes;
                    q = mid;
                    lo = mid;
                } else hi = mid;
            }
            if (found) best = found;
            else [w, h] = [Math.round(w * 0.8), Math.round(h * 0.8)];
        }
        if (!best) throw new Error("Could not reach that size; try a larger target.");
        return { text: `${(files[0].bytes.length / 1024).toFixed(0)} KB → ${(best.length / 1024).toFixed(1)} KB (target ${targetKb} KB), quality ${Math.round(q * 100)}%, ${w} × ${h}.`, files: [out(`${stem(files[0].name)}-${targetKb}kb`, best, fmt)] };
    });
}

/* ---------- overlays, logos, watermarks and text ---------- */

const POS: Record<string, [number, number]> = { "top-left": [0, 0], top: [0.5, 0], "top-right": [1, 0], left: [0, 0.5], center: [0.5, 0.5], right: [1, 0.5], "bottom-left": [0, 1], bottom: [0.5, 1], "bottom-right": [1, 1] };

export function placeBox(W: number, H: number, w: number, h: number, position: string, margin: number): [number, number] {
    const [fx, fy] = POS[position] ?? POS["bottom-right"];
    return [margin + (W - w - margin * 2) * fx, margin + (H - h - margin * 2) * fy];
}

export async function overlayImages(files: ImgInput[], fields: Fields = {}, mode: "overlay" | "logo" = "overlay"): Promise<ImgResult> {
    if (files.length < 2) throw new Error(mode === "logo" ? "Choose the photo first, then the logo." : "Choose the base image first, then the overlay.");
    return withBitmaps(files.slice(0, 2), async ([base, top]) => {
        const [c, ctx] = canvas(base.width, base.height);
        ctx.drawImage(base, 0, 0);
        const scale = num(fields, "size", mode === "logo" ? 20 : 100) / 100;
        const w = base.width * scale, h = (w / top.width) * top.height;
        const margin = (Math.min(base.width, base.height) * num(fields, "margin", mode === "logo" ? 3 : 0)) / 100;
        const [x, y] = placeBox(base.width, base.height, w, h, fields.position || (mode === "logo" ? "bottom-right" : "center"), margin);
        ctx.globalAlpha = num(fields, "opacity", mode === "logo" ? 90 : 50) / 100;
        ctx.globalCompositeOperation = (fields.blend || "source-over") as GlobalCompositeOperation;
        ctx.drawImage(top, x, y, w, h);
        const fmt = fmtOf(fields, /png/i.test(files[0].type ?? files[0].name) ? "png" : "jpeg");
        return { text: `${files[1].name} placed on ${files[0].name} at ${Math.round(w)} × ${Math.round(h)} px.`, files: [out(`${stem(files[0].name)}-${mode}`, await encode(c, fmt, 0.92), fmt)] };
    });
}

export const overlayImage = (f: ImgInput[], x: Fields) => overlayImages(f, x, "overlay");
export const addLogo = (f: ImgInput[], x: Fields) => overlayImages(f, x, "logo");

function drawCaption(ctx: CanvasRenderingContext2D, W: number, H: number, text: string, fields: Fields, defaults: { pos: string; size: number; font: string; outline: boolean }) {
    const size = Math.max(8, (H * num(fields, "size", defaults.size)) / 100);
    ctx.font = `${fields.bold === "no" ? "" : "bold "}${size}px ${fields.font || defaults.font}`;
    ctx.textAlign = "center";
    const pos = fields.position || defaults.pos;
    const lines = wrap(ctx, text, W * 0.92);
    const lh = size * 1.15;
    const [, fy] = POS[pos] ?? POS.bottom;
    const blockH = lh * lines.length;
    const top = fy === 0 ? H * 0.04 : fy === 1 ? H * 0.96 - blockH : (H - blockH) / 2;
    const [fx] = POS[pos] ?? POS.bottom;
    ctx.textAlign = fx === 0 ? "left" : fx === 1 ? "right" : "center";
    const x = fx === 0 ? W * 0.04 : fx === 1 ? W * 0.96 : W / 2;
    ctx.textBaseline = "top";
    lines.forEach((line, i) => {
        const y = top + i * lh;
        if (fields.box === "yes") {
            const m = ctx.measureText(line).width;
            ctx.fillStyle = color(fields.boxColor, "#000000") + "99";
            const bx = ctx.textAlign === "left" ? x - size * 0.3 : ctx.textAlign === "right" ? x - m - size * 0.3 : x - m / 2 - size * 0.3;
            ctx.fillRect(bx, y - size * 0.08, m + size * 0.6, lh);
        }
        if (defaults.outline && fields.outline !== "no") {
            ctx.lineWidth = Math.max(2, size / 8);
            ctx.lineJoin = "round";
            ctx.strokeStyle = color(fields.outlineColor, "#000000");
            ctx.strokeText(line, x, y);
        }
        ctx.fillStyle = color(fields.color, "#ffffff");
        ctx.fillText(line, x, y);
    });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
    const lines: string[] = [];
    for (const para of text.split(/\r?\n/)) {
        let line = "";
        for (const word of para.split(/\s+/)) {
            const next = line ? `${line} ${word}` : word;
            if (ctx.measureText(next).width > maxW && line) {
                lines.push(line);
                line = word;
            } else line = next;
        }
        lines.push(line);
    }
    return lines;
}

async function textOnImage(files: ImgInput[], fields: Fields, mode: "text" | "caption" | "meme" | "watermark"): Promise<ImgResult> {
    return withBitmaps(files.slice(0, mode === "watermark" ? 2 : 1), async ([b, logo]) => {
        const captionBar = mode === "caption" && fields.style !== "overlay";
        const barH = captionBar ? Math.round(b.height * Math.max(8, num(fields, "barSize", 18)) / 100) : 0;
        const [c, ctx] = canvas(b.width, b.height + barH);
        if (captionBar) {
            ctx.fillStyle = color(fields.barColor, "#ffffff");
            ctx.fillRect(0, 0, c.width, c.height);
        }
        ctx.drawImage(b, 0, fields.barPosition === "top" ? barH : 0);
        if (mode === "meme") {
            const font = 'Impact, "Arial Black", "Helvetica Neue", sans-serif';
            const up = (s: string) => (fields.upper === "no" ? s : s.toUpperCase());
            if (fields.top?.trim()) drawCaption(ctx, c.width, c.height, up(fields.top), { ...fields, position: "top" }, { pos: "top", size: 11, font, outline: true });
            if (fields.bottom?.trim()) drawCaption(ctx, c.width, c.height, up(fields.bottom), { ...fields, position: "bottom" }, { pos: "bottom", size: 11, font, outline: true });
            if (!fields.top?.trim() && !fields.bottom?.trim()) throw new Error("Type top text, bottom text or both.");
        } else if (mode === "watermark") {
            ctx.globalAlpha = num(fields, "opacity", 35) / 100;
            const text = (fields.text ?? "").trim();
            if (logo) {
                const w = b.width * num(fields, "size", 20) / 100, h = (w / logo.width) * logo.height;
                if (fields.tile === "yes") for (let y = 0; y < b.height; y += h * 2) for (let x = (y / (h * 2)) % 2 ? w : 0; x < b.width; x += w * 2) ctx.drawImage(logo, x, y, w, h);
                else ctx.drawImage(logo, ...placeBox(b.width, b.height, w, h, fields.position || "bottom-right", b.width * 0.03), w, h);
            } else {
                if (!text) throw new Error("Type watermark text, or add a logo image as the second file.");
                const size = Math.max(10, (b.height * num(fields, "size", 6)) / 100);
                ctx.font = `bold ${size}px system-ui, sans-serif`;
                ctx.fillStyle = color(fields.color, "#ffffff");
                ctx.strokeStyle = "rgba(0,0,0,0.6)";
                ctx.lineWidth = Math.max(1, size / 14);
                if (fields.tile === "yes") {
                    ctx.save();
                    ctx.translate(b.width / 2, b.height / 2);
                    ctx.rotate(-Math.PI / 6);
                    const tw = ctx.measureText(text).width + size * 3;
                    const R = Math.hypot(b.width, b.height);
                    for (let y = -R / 2; y < R / 2; y += size * 4) for (let x = -R / 2; x < R / 2; x += tw) {
                        ctx.strokeText(text, x, y);
                        ctx.fillText(text, x, y);
                    }
                    ctx.restore();
                } else drawCaption(ctx, b.width, b.height, text, { ...fields, size: String(num(fields, "size", 6)) }, { pos: "bottom-right", size: 6, font: "system-ui, sans-serif", outline: true });
            }
            ctx.globalAlpha = 1;
        } else {
            const text = (fields.text ?? "").trim();
            if (!text) throw new Error("Type the text to add.");
            if (captionBar) {
                ctx.save();
                const y0 = fields.barPosition === "top" ? 0 : b.height;
                ctx.translate(0, y0);
                drawCaption(ctx, c.width, barH, text, { ...fields, position: "center", color: fields.color || "#111111" }, { pos: "center", size: 34, font: "system-ui, sans-serif", outline: false });
                ctx.restore();
            } else drawCaption(ctx, c.width, c.height, text, fields, { pos: "bottom", size: 7, font: "system-ui, sans-serif", outline: true });
        }
        const fmt = fmtOf(fields, /png/i.test(files[0].type ?? files[0].name) ? "png" : "jpeg");
        return { text: `${c.width} × ${c.height}`, files: [out(`${stem(files[0].name)}-${mode}`, await encode(c, fmt, 0.92), fmt)] };
    });
}

export const addTextToImage = (f: ImgInput[], x: Fields) => textOnImage(f, x, "text");
export const addCaption = (f: ImgInput[], x: Fields) => textOnImage(f, x, "caption");
export const makeMeme = (f: ImgInput[], x: Fields) => textOnImage(f, x, "meme");
export const watermarkImage = (f: ImgInput[], x: Fields) => textOnImage(f, x, "watermark");

/* ---------- DPI ---------- */

let CRC: Uint32Array | null = null;
function crc32(bytes: Uint8Array): number {
    if (!CRC) CRC = new Uint32Array(256).map((_, n) => {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        return c >>> 0;
    });
    let c = 0xffffffff;
    for (const b of bytes) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}

/** Set the stored resolution without touching pixels: PNG pHYs chunk or JPEG JFIF density. */
export function setDpi(bytes: Uint8Array, dpi: number): Uint8Array {
    if (!(dpi >= 1 && dpi <= 65535)) throw new Error("DPI must be from 1 to 65535.");
    if (bytes[0] === 0x89 && bytes[1] === 0x50) {
        const ppm = Math.round(dpi / 0.0254);
        const body = new Uint8Array(13);
        body.set([0x70, 0x48, 0x59, 0x73]);
        const v = new DataView(body.buffer);
        v.setUint32(4, ppm);
        v.setUint32(8, ppm);
        body[12] = 1;
        const chunk = new Uint8Array(21);
        new DataView(chunk.buffer).setUint32(0, 9);
        chunk.set(body, 4);
        new DataView(chunk.buffer).setUint32(17, crc32(body));
        const parts: Uint8Array[] = [bytes.subarray(0, 8)];
        let o = 8, inserted = false;
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        while (o + 12 <= bytes.length) {
            const len = view.getUint32(o);
            const type = String.fromCharCode(...bytes.subarray(o + 4, o + 8));
            const whole = bytes.subarray(o, o + 12 + len);
            if (type !== "pHYs") parts.push(whole);
            if (type === "IHDR" && !inserted) {
                parts.push(chunk);
                inserted = true;
            }
            o += 12 + len;
        }
        const total = parts.reduce((s, p) => s + p.length, 0);
        const outBytes = new Uint8Array(total);
        let p = 0;
        for (const part of parts) {
            outBytes.set(part, p);
            p += part.length;
        }
        return outBytes;
    }
    if (bytes[0] === 0xff && bytes[1] === 0xd8) {
        const copy = bytes.slice();
        if (copy[2] === 0xff && copy[3] === 0xe0 && String.fromCharCode(...copy.subarray(6, 10)) === "JFIF") {
            copy[13] = 1;
            copy[14] = dpi >> 8;
            copy[15] = dpi & 255;
            copy[16] = dpi >> 8;
            copy[17] = dpi & 255;
            return copy;
        }
        const app0 = new Uint8Array([0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 1, dpi >> 8, dpi & 255, dpi >> 8, dpi & 255, 0, 0]);
        const outBytes = new Uint8Array(bytes.length + app0.length);
        outBytes.set(bytes.subarray(0, 2));
        outBytes.set(app0, 2);
        outBytes.set(bytes.subarray(2), 2 + app0.length);
        return outBytes;
    }
    throw new Error("Only PNG and JPG files store a DPI value this tool can change.");
}

export function readDpi(bytes: Uint8Array): number | null {
    if (bytes[0] === 0x89) {
        const i = new TextDecoder("latin1").decode(bytes.subarray(0, Math.min(bytes.length, 1 << 16))).indexOf("pHYs");
        if (i < 0) return null;
        const v = new DataView(bytes.buffer, bytes.byteOffset + i + 4);
        return bytes[i + 12] === 1 ? Math.round(v.getUint32(0) * 0.0254) : null;
    }
    if (bytes[0] === 0xff && String.fromCharCode(...bytes.subarray(6, 10)) === "JFIF") {
        const unit = bytes[13], x = (bytes[14] << 8) | bytes[15];
        return unit === 1 ? x : unit === 2 ? Math.round(x * 2.54) : null;
    }
    return null;
}

export async function changeDpi(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    if (!files.length) throw new Error("Choose a PNG or JPG image.");
    const dpi = Math.round(num(fields, "dpi", 300));
    const results = files.map((f) => {
        const ext = /png/i.test(f.type ?? "") || /\.png$/i.test(f.name) ? "png" : "jpg";
        return { name: `${stem(f.name)}-${dpi}dpi.${ext}`, bytes: setDpi(f.bytes, dpi), mime: ext === "png" ? "image/png" : "image/jpeg", before: readDpi(f.bytes) };
    });
    return { text: results.map((r, i) => `${files[i].name}: ${r.before ?? "no"} DPI → ${dpi} DPI (pixels unchanged)`).join("\n"), files: results.map(({ name, bytes, mime }) => ({ name, bytes, mime })) };
}

/* ---------- steganography ---------- */

const MAGIC = [0x57, 0x55, 0x53, 0x31];

export function embedMessage(img: RgbaImage, message: string): RgbaImage {
    const data = new TextEncoder().encode(message);
    const payload = new Uint8Array(8 + data.length);
    payload.set(MAGIC);
    new DataView(payload.buffer).setUint32(4, data.length);
    payload.set(data, 8);
    const capacity = Math.floor((img.width * img.height * 3) / 8);
    if (payload.length > capacity) throw new Error(`The message is too long for this image; it holds ${capacity - 8} bytes.`);
    const px = new Uint8ClampedArray(img.pixels);
    let bit = 0;
    for (let i = 0; i < px.length && bit < payload.length * 8; i++) {
        if (i % 4 === 3) {
            px[i] = 255;
            continue;
        }
        const b = (payload[bit >> 3] >> (7 - (bit & 7))) & 1;
        px[i] = (px[i] & 0xfe) | b;
        bit++;
    }
    for (let i = 3; i < px.length; i += 4) px[i] = 255;
    return { width: img.width, height: img.height, pixels: px };
}

export function extractMessage(img: RgbaImage): string | null {
    const px = img.pixels;
    const readBytes = (n: number, startBit: number) => {
        const out = new Uint8Array(n);
        let bit = 0, i = 0, skipped = 0;
        while (bit < startBit + n * 8 && i < px.length) {
            if (i % 4 !== 3) {
                if (skipped >= startBit) {
                    const k = bit - startBit;
                    out[k >> 3] |= (px[i] & 1) << (7 - (k & 7));
                } else skipped++;
                bit++;
            }
            i++;
        }
        return out;
    };
    const head = readBytes(8, 0);
    if (!MAGIC.every((m, i) => head[i] === m)) return null;
    const len = new DataView(head.buffer).getUint32(4);
    if (len > (px.length * 3) / 32) return null;
    return new TextDecoder().decode(readBytes(len, 64));
}

export async function steganography(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        const img = toRgba(b);
        if (fields.mode === "decode") {
            const msg = extractMessage(img);
            return { text: msg === null ? "No hidden message from this tool was found. Images saved as JPG, resized or re-compressed lose hidden data." : `Hidden message:\n\n${msg}` };
        }
        const message = fields.message ?? "";
        if (!message.trim()) throw new Error("Type the message to hide.");
        const encoded = embedMessage(img, message);
        return { text: `Hid ${new TextEncoder().encode(message).length} bytes in the lowest bit of each colour. Share the PNG as a file; JPG or social-media recompression destroys it.`, files: [out(`${stem(files[0].name)}-secret`, await encode(fromRgba(encoded), "png"), "png")] };
    });
}

/* ---------- app icons and passport photos ---------- */

export const APP_ICON_SIZES: { name: string; size: number }[] = [
    ...[20, 29, 40, 58, 60, 76, 80, 87, 120, 152, 167, 180, 1024].map((s) => ({ name: `ios/icon-${s}.png`, size: s })),
    ...[["mdpi", 48], ["hdpi", 72], ["xhdpi", 96], ["xxhdpi", 144], ["xxxhdpi", 192]].map(([d, s]) => ({ name: `android/mipmap-${d}/ic_launcher.png`, size: s as number })),
    { name: "android/play-store-512.png", size: 512 },
    ...[16, 32, 48, 192, 512].map((s) => ({ name: `web/icon-${s}.png`, size: s })),
    { name: "web/apple-touch-icon.png", size: 180 },
];

export async function appIcons(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        const zip: Record<string, Uint8Array> = {};
        const bg = fields.background && fields.background !== "transparent" ? color(fields.background, "#ffffff") : null;
        const pad = Math.max(0, Math.min(40, num(fields, "padding", 0))) / 100;
        const make = async (size: number, opaque: boolean) => {
            const [c, ctx] = canvas(size, size);
            if (bg || opaque) {
                ctx.fillStyle = bg ?? "#ffffff";
                ctx.fillRect(0, 0, size, size);
            }
            const inner = size * (1 - pad * 2);
            drawCover(ctx, b, size * pad, size * pad, inner, inner, "contain");
            return c;
        };
        for (const icon of APP_ICON_SIZES) zip[icon.name] = await encode(await make(icon.size, icon.name.startsWith("ios/")), "png");
        const icoEntries = [];
        for (const s of [16, 32, 48]) icoEntries.push({ size: s, png: await encode(await make(s, false), "png") });
        zip["web/favicon.ico"] = buildIco(icoEntries);
        zip["web/manifest-icons.json"] = new TextEncoder().encode(JSON.stringify({ icons: [192, 512].map((s) => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })) }, null, 2));
        return { text: `${Object.keys(zip).length} files for iOS, Android and the web. iOS icons are opaque, as the App Store requires.`, files: [{ name: "app-icons.zip", bytes: zipSync(zip, { level: 0 }), mime: "application/zip" }] };
    });
}

export const PASSPORT_SIZES: Record<string, [number, number, string]> = {
    "us": [51, 51, "US passport / visa 2×2 in"],
    "eu": [35, 45, "EU, UK, India and most countries 35×45 mm"],
    "ca": [50, 70, "Canada 50×70 mm"],
    "cn": [33, 48, "China 33×48 mm"],
    "jp": [35, 45, "Japan 35×45 mm"],
    "au": [35, 45, "Australia 35×45 mm"],
};

export async function passportPhoto(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    const spec = PASSPORT_SIZES[fields.country || "eu"] ?? PASSPORT_SIZES.eu;
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        const dpi = 600, mm = (v: number) => Math.round((v / 25.4) * dpi);
        const pw = mm(spec[0]), ph = mm(spec[1]);
        const [photo, pctx] = canvas(pw, ph);
        pctx.fillStyle = color(fields.background, "#ffffff");
        pctx.fillRect(0, 0, pw, ph);
        const zoom = Math.max(50, Math.min(300, num(fields, "zoom", 100))) / 100;
        const k = Math.max(pw / b.width, ph / b.height) * zoom;
        const dx = (num(fields, "offsetX", 0) / 100) * pw, dy = (num(fields, "offsetY", 0) / 100) * ph;
        pctx.drawImage(b, (pw - b.width * k) / 2 + dx, (ph - b.height * k) / 2 + dy, b.width * k, b.height * k);
        if (fields.guides === "yes") {
            pctx.strokeStyle = "rgba(255,0,0,0.6)";
            pctx.setLineDash([12, 8]);
            pctx.strokeRect(pw * 0.2, ph * 0.1, pw * 0.6, ph * 0.7);
        }
        const single = setDpi(await encode(photo, "jpeg", 0.95), dpi);
        const [sw, sh] = [mm(152.4), mm(101.6)];
        const [sheet, sctx] = canvas(sw, sh);
        sctx.fillStyle = "#ffffff";
        sctx.fillRect(0, 0, sw, sh);
        const gap = mm(3);
        const cols = Math.floor((sw - gap) / (pw + gap)), rows = Math.floor((sh - gap) / (ph + gap));
        const ox = (sw - cols * pw - (cols - 1) * gap) / 2, oy = (sh - rows * ph - (rows - 1) * gap) / 2;
        for (let r = 0; r < rows; r++) for (let c2 = 0; c2 < cols; c2++) {
            sctx.drawImage(photo, ox + c2 * (pw + gap), oy + r * (ph + gap));
            sctx.strokeStyle = "#cccccc";
            sctx.strokeRect(ox + c2 * (pw + gap), oy + r * (ph + gap), pw, ph);
        }
        const sheetBytes = setDpi(await encode(sheet, "jpeg", 0.95), dpi);
        return {
            text: `${spec[2]}: ${pw} × ${ph} px at ${dpi} DPI. The 6×4 in print sheet holds ${cols * rows} photos. Check your country's rules for head size, expression and background.`,
            files: [
                { name: `passport-${fields.country || "eu"}.jpg`, bytes: single, mime: "image/jpeg" },
                { name: `passport-${fields.country || "eu"}-6x4-sheet.jpg`, bytes: sheetBytes, mime: "image/jpeg" },
            ],
        };
    });
}

/** Turn a pixel image into SVG by quantising colours and merging runs of same-coloured pixels into rectangles. */
export function traceToSvg(img: RgbaImage, colors: number, maxSide = 200): string {
    let src = img;
    if (Math.max(img.width, img.height) > maxSide) src = applyFilter("resize", img, { mode: "max", maxSide });
    const q = applyFilter("posterize", src, { levels: Math.max(2, Math.min(8, Math.round(Math.cbrt(colors)) + 1)) });
    const { width: w, height: h, pixels: px } = q;
    const byColor = new Map<string, string[]>();
    for (let y = 0; y < h; y++) {
        let x = 0;
        while (x < w) {
            const i = (y * w + x) * 4;
            if (px[i + 3] < 128) {
                x++;
                continue;
            }
            const key = `#${[px[i], px[i + 1], px[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
            let end = x + 1;
            while (end < w) {
                const j = (y * w + end) * 4;
                if (px[j] !== px[i] || px[j + 1] !== px[i + 1] || px[j + 2] !== px[i + 2] || px[j + 3] < 128) break;
                end++;
            }
            const list = byColor.get(key) ?? [];
            list.push(`M${x} ${y}h${end - x}v1h-${end - x}z`);
            byColor.set(key, list);
            x = end;
        }
    }
    const paths = [...byColor.entries()].sort((a, b) => b[1].length - a[1].length).map(([c, d]) => `<path fill="${c}" d="${d.join("")}"/>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${img.width}" height="${img.height}" shape-rendering="crispEdges">${paths.join("")}</svg>`;
}

export async function imageToSvg(files: ImgInput[], fields: Fields = {}): Promise<ImgResult> {
    return withBitmaps(files.slice(0, 1), async ([b]) => {
        const svg = traceToSvg(toRgba(b), num(fields, "colors", 16), num(fields, "detail", 160));
        return { text: `${(svg.length / 1024).toFixed(1)} KB SVG. Lower the detail for smaller files; this tracer is best for logos, icons and pixel art.`, files: [{ name: `${stem(files[0].name)}.svg`, bytes: new TextEncoder().encode(svg), mime: "image/svg+xml" }] };
    });
}
