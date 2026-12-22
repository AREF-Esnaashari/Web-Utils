/** Canvas-free framing helpers: crop to a ratio, background fill, window chrome and device mockups. */

import type { FilterParams, RgbaImage } from "./filters";

type Rgba = [number, number, number, number];

export const FRAME_NAMES = ["crop-ratio", "background", "window", "device", "split", "social", "profile", "signature", "studio"] as const;

/** Output sizes for common social media image slots. */
export const SOCIAL_SIZES: Record<string, [number, number]> = {
    "instagram-square": [1080, 1080], "instagram-portrait": [1080, 1350], "instagram-story": [1080, 1920],
    "facebook-post": [1200, 630], "facebook-cover": [1640, 624], "x-post": [1600, 900], "x-header": [1500, 500],
    "linkedin-post": [1200, 627], "linkedin-banner": [1584, 396], "youtube-thumbnail": [1280, 720], "pinterest-pin": [1000, 1500], "tiktok-video": [1080, 1920], "youtube-banner": [2560, 1440], "open-graph": [1200, 630],
};
export type FrameName = (typeof FRAME_NAMES)[number];

function hex(value: unknown, fallback: string): Rgba {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(value ?? fallback)) ?? /^#?([0-9a-f]{6})$/i.exec(fallback)!;
    const n = parseInt(m[1], 16);
    return [n >> 16, (n >> 8) & 255, n & 255, 255];
}

function num(p: FilterParams, key: string, d: number): number {
    const v = Number(p[key]);
    return Number.isFinite(v) ? v : d;
}

function blank(w: number, h: number, color: Rgba = [0, 0, 0, 0]): RgbaImage {
    const pixels = new Uint8ClampedArray(w * h * 4);
    if (color[3] || color[0] || color[1] || color[2]) for (let i = 0; i < pixels.length; i += 4) pixels.set(color, i);
    return { width: w, height: h, pixels };
}

export function cropRect(img: RgbaImage, x: number, y: number, w: number, h: number): RgbaImage {
    const out = new Uint8ClampedArray(w * h * 4);
    for (let row = 0; row < h; row++) out.set(img.pixels.subarray(((row + y) * img.width + x) * 4, ((row + y) * img.width + x + w) * 4), row * w * 4);
    return { width: w, height: h, pixels: out };
}

/** Alpha-composite `src` onto `dst` at (x, y). */
function blit(dst: RgbaImage, src: RgbaImage, x: number, y: number): void {
    for (let sy = 0; sy < src.height; sy++) {
        const dy = sy + y;
        if (dy < 0 || dy >= dst.height) continue;
        for (let sx = 0; sx < src.width; sx++) {
            const dx = sx + x;
            if (dx < 0 || dx >= dst.width) continue;
            const s = (sy * src.width + sx) * 4, d = (dy * dst.width + dx) * 4;
            const a = src.pixels[s + 3] / 255;
            if (a === 0) continue;
            const da = dst.pixels[d + 3] / 255;
            const oa = a + da * (1 - a);
            for (let c = 0; c < 3; c++) dst.pixels[d + c] = (src.pixels[s + c] * a + dst.pixels[d + c] * da * (1 - a)) / oa;
            dst.pixels[d + 3] = oa * 255;
        }
    }
}

/** Fill a rounded rectangle with anti-aliased edges. */
function fillRound(dst: RgbaImage, x0: number, y0: number, w: number, h: number, r: number, color: Rgba): void {
    const shape = blank(Math.ceil(w), Math.ceil(h));
    const rad = Math.min(r, w / 2, h / 2);
    for (let y = 0; y < shape.height; y++) for (let x = 0; x < shape.width; x++) {
        const px = x + 0.5, py = y + 0.5;
        const cx = px < rad ? rad : px > w - rad ? w - rad : px;
        const cy = py < rad ? rad : py > h - rad ? h - rad : py;
        const d = Math.hypot(px - cx, py - cy);
        const cover = rad === 0 ? 1 : d <= rad - 0.5 ? 1 : d >= rad + 0.5 ? 0 : rad + 0.5 - d;
        if (cover > 0) shape.pixels.set([color[0], color[1], color[2], color[3] * cover], (y * shape.width + x) * 4);
    }
    blit(dst, shape, Math.round(x0), Math.round(y0));
}

function circle(dst: RgbaImage, cx: number, cy: number, r: number, color: Rgba): void {
    fillRound(dst, cx - r, cy - r, r * 2, r * 2, r, color);
}

function cropToRatio(img: RgbaImage, p: FilterParams): RgbaImage {
    const [rw, rh] = String(p.ratio ?? "1:1").split(":").map(Number);
    if (!(rw > 0 && rh > 0)) throw new Error("Enter a ratio like 16:9.");
    const target = rw / rh;
    let w = img.width, h = img.height;
    if (w / h > target) w = Math.max(1, Math.round(h * target));
    else h = Math.max(1, Math.round(w / target));
    const pos = String(p.position ?? "center");
    const fx = pos === "start" ? 0 : pos === "end" ? 1 : 0.5;
    return cropRect(img, Math.round((img.width - w) * fx), Math.round((img.height - h) * fx), w, h);
}

function windowFrame(img: RgbaImage, p: FilterParams): RgbaImage {
    const style = String(p.style ?? "mac");
    const dark = p.dark === true || p.dark === "true";
    const bar = Math.max(24, Math.round(img.width * 0.045)) + (style === "browser" ? Math.round(img.width * 0.03) : 0);
    const margin = Math.round(num(p, "margin", 6) / 100 * img.width);
    const radius = style === "windows" ? Math.round(bar * 0.25) : Math.round(bar * 0.4);
    const w = img.width + margin * 2, h = img.height + bar + margin * 2;
    const transparent = !(p.transparent === false || p.transparent === "false");
    const out = transparent ? blank(w, h) : blank(w, h, hex(p.background, "#e5e7eb"));
    const chrome: Rgba = dark ? [40, 42, 48, 255] : [236, 236, 238, 255];
    if (margin > 0) fillRound(out, margin - 1, margin + 2, img.width + 2, img.height + bar, radius, [0, 0, 0, 50]);
    fillRound(out, margin, margin, img.width, img.height + bar, radius, chrome);
    const content = { ...img, pixels: new Uint8ClampedArray(img.pixels) };
    blit(out, content, margin, margin + bar);
    const cy = margin + (style === "browser" ? bar * 0.3 : bar / 2), dot = Math.max(4, bar * (style === "browser" ? 0.12 : 0.18));
    if (style === "windows") {
        const glyph: Rgba = dark ? [220, 220, 220, 255] : [60, 60, 60, 255];
        const right = margin + img.width - bar * 0.6;
        fillRound(out, right - dot, cy - 1, dot * 2, 2, 0, glyph);
        fillRound(out, right - bar * 1.6 - dot, cy - dot, dot * 2, dot * 2, 0, glyph);
        fillRound(out, right - bar * 1.6 - dot + 2, cy - dot + 2, dot * 2 - 4, dot * 2 - 4, 0, chrome);
        fillRound(out, right - bar * 3.2 - dot, cy, dot * 2, 2, 0, glyph);
    } else {
        [[255, 95, 87], [254, 188, 46], [40, 200, 64]].forEach(([r, g, b], i) => circle(out, margin + bar * 0.5 + i * dot * 3.2, cy, dot, [r, g, b, 255]));
    }
    if (style === "browser") {
        const barColor: Rgba = dark ? [28, 30, 34, 255] : [255, 255, 255, 255];
        fillRound(out, margin + img.width * 0.15, margin + bar * 0.55, img.width * 0.7, bar * 0.32, bar * 0.16, barColor);
    }
    return out;
}

function deviceMockup(img: RgbaImage, p: FilterParams): RgbaImage {
    const kind = String(p.device ?? "phone");
    const body = hex(p.color, "#1f2937");
    if (kind === "laptop") {
        const bezel = Math.round(img.width * 0.03), top = Math.round(img.width * 0.04);
        const lidW = img.width + bezel * 2, lidH = img.height + bezel + top;
        const baseH = Math.round(img.width * 0.045), extra = Math.round(img.width * 0.1);
        const out = blank(lidW + extra * 2, lidH + baseH);
        fillRound(out, extra, 0, lidW, lidH + bezel, bezel, body);
        circle(out, extra + lidW / 2, top / 2, Math.max(2, top * 0.12), [70, 70, 75, 255]);
        blit(out, img, extra + bezel, top);
        const base: Rgba = [Math.min(255, body[0] + 150), Math.min(255, body[1] + 150), Math.min(255, body[2] + 150), 255];
        fillRound(out, 0, lidH, out.width, baseH, baseH / 2, base);
        fillRound(out, out.width / 2 - out.width * 0.08, lidH, out.width * 0.16, baseH * 0.35, baseH * 0.2, [body[0], body[1], body[2], 120]);
        return out;
    }
    const tablet = kind === "tablet";
    const bezel = Math.round(img.width * (tablet ? 0.05 : 0.04));
    const w = img.width + bezel * 2, h = img.height + bezel * 2;
    const radius = Math.round(w * (tablet ? 0.06 : 0.12));
    const out = blank(w, h);
    fillRound(out, 0, 0, w, h, radius, body);
    const screen = blank(img.width, img.height);
    blit(screen, img, 0, 0);
    const inner = Math.max(0, radius - bezel);
    for (let y = 0; y < screen.height; y++) for (let x = 0; x < screen.width; x++) {
        const px = x + 0.5, py = y + 0.5;
        const cx = px < inner ? inner : px > screen.width - inner ? screen.width - inner : px;
        const cy = py < inner ? inner : py > screen.height - inner ? screen.height - inner : py;
        const d = Math.hypot(px - cx, py - cy);
        if (inner && d > inner) screen.pixels[(y * screen.width + x) * 4 + 3] = 0;
    }
    blit(out, screen, bezel, bezel);
    if (!tablet) fillRound(out, w / 2 - w * 0.13, bezel + img.width * 0.02, w * 0.26, img.width * 0.07, img.width * 0.035, [0, 0, 0, 255]);
    return out;
}

function split(img: RgbaImage, p: FilterParams): RgbaImage {
    const part = String(p.part ?? "left");
    const { width: w, height: h } = img;
    const hw = Math.ceil(w / 2), hh = Math.ceil(h / 2);
    if (part === "left") return cropRect(img, 0, 0, hw, h);
    if (part === "right") return cropRect(img, w - hw, 0, hw, h);
    if (part === "top") return cropRect(img, 0, 0, w, hh);
    return cropRect(img, 0, h - hh, w, hh);
}

/** Bilinear resample used by the social and profile presets. */
function resample(img: RgbaImage, tw: number, th: number): RgbaImage {
    const out = new Uint8ClampedArray(tw * th * 4);
    const sx = img.width / tw, sy = img.height / th;
    // Average a block of source pixels per output pixel when shrinking, so the result does not alias.
    const bx = Math.max(1, Math.floor(sx)), by = Math.max(1, Math.floor(sy));
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
        const x0 = Math.min(img.width - bx, Math.floor(x * sx)), y0 = Math.min(img.height - by, Math.floor(y * sy));
        const acc = [0, 0, 0, 0];
        for (let yy = 0; yy < by; yy++) for (let xx = 0; xx < bx; xx++) {
            const i = ((y0 + yy) * img.width + x0 + xx) * 4;
            for (let c = 0; c < 4; c++) acc[c] += img.pixels[i + c];
        }
        for (let c = 0; c < 4; c++) out[(y * tw + x) * 4 + c] = acc[c] / (bx * by);
    }
    return { width: tw, height: th, pixels: out };
}

function social(img: RgbaImage, p: FilterParams): RgbaImage {
    const size = SOCIAL_SIZES[String(p.preset ?? "instagram-square")];
    if (!size) throw new Error("Choose a social media size.");
    const [tw, th] = size;
    if (String(p.fit ?? "crop") === "pad") {
        const k = Math.min(tw / img.width, th / img.height);
        const w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
        const out = blank(tw, th, hex(p.background, "#ffffff"));
        blit(out, resample(img, w, h), Math.floor((tw - w) / 2), Math.floor((th - h) / 2));
        return out;
    }
    return resample(cropToRatio(img, { ratio: `${tw}:${th}`, position: p.position ?? "center" }), tw, th);
}

function profile(img: RgbaImage, p: FilterParams): RgbaImage {
    const size = Math.max(32, Math.min(2048, Math.round(num(p, "size", 512))));
    let face = resample(cropToRatio(img, { ratio: "1:1", position: "center" }), size, size);
    if (p.transparent === false || p.transparent === "false") {
        const bg = blank(size, size, hex(p.background, "#ffffff"));
        blit(bg, face, 0, 0);
        face = bg;
    }
    const ringPct = num(p, "ring", 4) / 100;
    const ring = Math.round(size * ringPct);
    const out = blank(size, size);
    const shape = String(p.shape ?? "circle");
    const r = size / 2;
    if (ring > 0) fillRound(out, 0, 0, size, size, shape === "circle" ? r : size * 0.12, hex(p.ringColor, "#2563eb"));
    const inner = resample(face, size - ring * 2, size - ring * 2);
    const ir = inner.width / 2;
    if (shape !== "square") {
        const rad = shape === "circle" ? ir : inner.width * 0.12;
        for (let y = 0; y < inner.height; y++) for (let x = 0; x < inner.width; x++) {
            const px = x + 0.5, py = y + 0.5;
            const cx = px < rad ? rad : px > inner.width - rad ? inner.width - rad : px;
            const cy = py < rad ? rad : py > inner.height - rad ? inner.height - rad : py;
            const d = Math.hypot(px - cx, py - cy);
            const cover = d <= rad - 0.5 ? 1 : d >= rad + 0.5 ? 0 : rad + 0.5 - d;
            inner.pixels[(y * inner.width + x) * 4 + 3] *= cover;
        }
    }
    blit(out, inner, ring, ring);
    return out;
}

function signature(img: RgbaImage, p: FilterParams): RgbaImage {
    const threshold = num(p, "threshold", 60) / 100 * 255;
    const ink = p.recolor === true || p.recolor === "true" ? hex(p.color, "#1e3a8a") : null;
    const { width: w, height: h } = img;
    const out = new Uint8ClampedArray(img.pixels);
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let i = 0; i < w * h; i++) {
        const o = i * 4;
        const l = 0.299 * out[o] + 0.587 * out[o + 1] + 0.114 * out[o + 2];
        // Soft edge: fully opaque well below the threshold, fading to clear at it.
        const a = l >= threshold ? 0 : Math.min(1, (threshold - l) / Math.max(1, threshold * 0.35));
        out[o + 3] = Math.round(out[o + 3] * a);
        if (ink && a > 0) out.set(ink.slice(0, 3), o);
        if (out[o + 3] > 24) {
            const x = i % w, y = (i / w) | 0;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
    }
    const res = { width: w, height: h, pixels: out };
    if (maxX < 0) throw new Error("No ink found; raise the threshold.");
    if (p.crop === false || p.crop === "false") return res;
    const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.04);
    const x0 = Math.max(0, minX - pad), y0 = Math.max(0, minY - pad);
    return cropRect(res, x0, y0, Math.min(w, maxX + pad + 1) - x0, Math.min(h, maxY + pad + 1) - y0);
}

function studio(img: RgbaImage, p: FilterParams): RgbaImage {
    const padPct = num(p, "padding", 8) / 100;
    const pad = Math.round(Math.max(img.width, img.height) * padPct);
    const w = img.width + pad * 2, h = img.height + pad * 2;
    const a = hex(p.from, "#6366f1"), b = hex(p.to, "#ec4899");
    const out = blank(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const t = (x / w + y / h) / 2;
        out.pixels.set([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 255], (y * w + x) * 4);
    }
    const radius = Math.round(Math.min(img.width, img.height) * num(p, "radius", 3) / 100);
    const shadow = num(p, "shadow", 40) / 100;
    if (shadow > 0) for (let k = 6; k >= 1; k--) fillRound(out, pad - k * 2, pad + k * 3 - k * 2, img.width + k * 4, img.height + k * 4, radius + k * 2, [0, 0, 0, Math.round(255 * shadow * 0.06)]);
    const shot = { ...img, pixels: new Uint8ClampedArray(img.pixels) };
    if (radius > 0) {
        for (let y = 0; y < shot.height; y++) for (let x = 0; x < shot.width; x++) {
            const px = x + 0.5, py = y + 0.5;
            const cx = px < radius ? radius : px > shot.width - radius ? shot.width - radius : px;
            const cy = py < radius ? radius : py > shot.height - radius ? shot.height - radius : py;
            const d = Math.hypot(px - cx, py - cy);
            if (d > radius - 0.5) shot.pixels[(y * shot.width + x) * 4 + 3] *= Math.max(0, radius + 0.5 - d);
        }
    }
    blit(out, shot, pad, pad);
    return out;
}

export function applyFrame(name: FrameName, img: RgbaImage, p: FilterParams): RgbaImage {
    switch (name) {
        case "crop-ratio":
            return cropToRatio(img, p);
        case "background": {
            const out = blank(img.width, img.height, hex(p.color, "#ffffff"));
            blit(out, img, 0, 0);
            return out;
        }
        case "window":
            return windowFrame(img, p);
        case "device":
            return deviceMockup(img, p);
        case "split":
            return split(img, p);
        case "social":
            return social(img, p);
        case "profile":
            return profile(img, p);
        case "signature":
            return signature(img, p);
        case "studio":
            return studio(img, p);
    }
}

/** Pack PNG images into one ICO file (PNG-compressed entries, Vista and later). */
export function buildIco(entries: { size: number; png: Uint8Array }[]): Uint8Array {
    if (!entries.length) throw new Error("Add at least one icon size.");
    const header = 6 + entries.length * 16;
    const total = header + entries.reduce((s, e) => s + e.png.length, 0);
    const out = new Uint8Array(total);
    const view = new DataView(out.buffer);
    view.setUint16(2, 1, true);
    view.setUint16(4, entries.length, true);
    let offset = header;
    entries.forEach((e, i) => {
        const o = 6 + i * 16;
        out[o] = e.size >= 256 ? 0 : e.size;
        out[o + 1] = e.size >= 256 ? 0 : e.size;
        view.setUint16(o + 4, 1, true);
        view.setUint16(o + 6, 32, true);
        view.setUint32(o + 8, e.png.length, true);
        view.setUint32(o + 12, offset, true);
        out.set(e.png, offset);
        offset += e.png.length;
    });
    return out;
}
