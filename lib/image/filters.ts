/**
 * DOM-free pixel filters for the image filter tools. Every filter takes an RGBA
 * buffer and returns a new one (some change the dimensions), so they run the
 * same in the image worker and in tests.
 */

import { applyFrame } from "./frames";

export interface RgbaImage {
    width: number;
    height: number;
    pixels: Uint8ClampedArray;
}

export type FilterParams = Record<string, number | string | boolean>;

export const FILTER_NAMES = [
    "none", "grayscale", "sepia", "invert", "solarize", "posterize", "threshold", "gamma", "hue-shift", "colorize",
    "duotone", "vignette", "film-grain", "blur", "sharpen", "emboss", "edge-detection", "pixelate", "sketch", "dither",
    "remove-white", "remove-color", "replace-color", "square", "rounded-corners", "rotate", "flip", "preset",
    "white-balance", "levels", "grade", "denoise", "chroma-key", "circle", "border", "polaroid", "resize", "effect",
    "crop-ratio", "background", "window", "device", "split", "social", "profile", "cvd", "signature", "studio",
] as const;

export type FilterName = (typeof FILTER_NAMES)[number];

const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
const num = (p: FilterParams, k: string, d: number) => {
    const v = Number(p[k]);
    return Number.isFinite(v) ? v : d;
};

export function parseHex(hex: string): [number, number, number] {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) throw new Error(`"${hex}" is not a hex colour like #ff8800.`);
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function mapPixels(img: RgbaImage, fn: (r: number, g: number, b: number, a: number, i: number) => [number, number, number, number]): RgbaImage {
    const src = img.pixels;
    const out = new Uint8ClampedArray(src.length);
    for (let i = 0; i < src.length; i += 4) {
        const [r, g, b, a] = fn(src[i], src[i + 1], src[i + 2], src[i + 3], i / 4);
        out[i] = r;
        out[i + 1] = g;
        out[i + 2] = b;
        out[i + 3] = a;
    }
    return { width: img.width, height: img.height, pixels: out };
}

const luma = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
    const [x, y, z] = [r / 255, g / 255, b / 255];
    const max = Math.max(x, y, z);
    const min = Math.min(x, y, z);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === x ? (y - z) / d + (y < z ? 6 : 0) : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
    return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
}

/** Separable box blur run three times, a close approximation of a Gaussian blur. */
export function blurPixels(img: RgbaImage, radius: number): RgbaImage {
    const r = Math.max(0, Math.round(radius));
    if (r === 0) return { ...img, pixels: new Uint8ClampedArray(img.pixels) };
    const { width: w, height: h } = img;
    const cur = new Float32Array(img.pixels);
    const tmp = new Float32Array(cur.length);
    const pass = (src: Float32Array, dst: Float32Array, horizontal: boolean) => {
        const outer = horizontal ? h : w;
        const inner = horizontal ? w : h;
        const at = (o: number, i: number) => (horizontal ? (o * w + i) * 4 : (i * w + o) * 4);
        const span = 2 * r + 1;
        for (let o = 0; o < outer; o++) {
            for (let c = 0; c < 4; c++) {
                let sum = 0;
                for (let k = -r; k <= r; k++) sum += src[at(o, Math.min(inner - 1, Math.max(0, k))) + c];
                for (let i = 0; i < inner; i++) {
                    dst[at(o, i) + c] = sum / span;
                    sum += src[at(o, Math.min(inner - 1, i + r + 1)) + c] - src[at(o, Math.max(0, i - r)) + c];
                }
            }
        }
    };
    for (let iter = 0; iter < 3; iter++) {
        pass(cur, tmp, true);
        pass(tmp, cur, false);
    }
    return { width: w, height: h, pixels: Uint8ClampedArray.from(cur) };
}

function convolve(img: RgbaImage, kernel: number[], bias = 0, gray = false): RgbaImage {
    const { width: w, height: h, pixels: src } = img;
    const out = new Uint8ClampedArray(src.length);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            let r = 0, g = 0, b = 0;
            for (let ky = -1; ky <= 1; ky++) {
                for (let kx = -1; kx <= 1; kx++) {
                    const sx = Math.min(w - 1, Math.max(0, x + kx));
                    const sy = Math.min(h - 1, Math.max(0, y + ky));
                    const si = (sy * w + sx) * 4;
                    const k = kernel[(ky + 1) * 3 + kx + 1];
                    r += src[si] * k;
                    g += src[si + 1] * k;
                    b += src[si + 2] * k;
                }
            }
            const i = (y * w + x) * 4;
            if (gray) {
                const v = clamp(luma(r, g, b) + bias);
                out[i] = out[i + 1] = out[i + 2] = v;
            } else {
                out[i] = clamp(r + bias);
                out[i + 1] = clamp(g + bias);
                out[i + 2] = clamp(b + bias);
            }
            out[i + 3] = src[i + 3];
        }
    }
    return { width: w, height: h, pixels: out };
}

function sobel(img: RgbaImage, strength: number, invert: boolean): RgbaImage {
    const { width: w, height: h, pixels: src } = img;
    const g = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) g[i] = luma(src[i * 4], src[i * 4 + 1], src[i * 4 + 2]);
    const out = new Uint8ClampedArray(src.length);
    const at = (x: number, y: number) => g[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const gx = -at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1) + at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1);
            const gy = -at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1) + at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1);
            let v = clamp(Math.hypot(gx, gy) * strength);
            if (invert) v = 255 - v;
            const i = (y * w + x) * 4;
            out[i] = out[i + 1] = out[i + 2] = v;
            out[i + 3] = src[i + 3];
        }
    }
    return { width: w, height: h, pixels: out };
}

function seeded(seed: number) {
    let s = seed >>> 0 || 1;
    return () => {
        s ^= s << 13;
        s ^= s >>> 17;
        s ^= s << 5;
        return (s >>> 0) / 4294967296;
    };
}

function dither(img: RgbaImage, levels: number, color: boolean): RgbaImage {
    const { width: w, height: h } = img;
    const buf = new Float32Array(img.pixels);
    const step = 255 / (levels - 1);
    const q = (v: number) => Math.round(v / step) * step;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            if (!color) {
                const l = luma(buf[i], buf[i + 1], buf[i + 2]);
                buf[i] = buf[i + 1] = buf[i + 2] = l;
            }
            for (let c = 0; c < 3; c++) {
                const old = buf[i + c];
                const nv = q(Math.min(255, Math.max(0, old)));
                buf[i + c] = nv;
                const err = old - nv;
                const spread = (dx: number, dy: number, f: number) => {
                    const nx = x + dx, ny = y + dy;
                    if (nx >= 0 && nx < w && ny < h) buf[(ny * w + nx) * 4 + c] += err * f;
                };
                spread(1, 0, 7 / 16);
                spread(-1, 1, 3 / 16);
                spread(0, 1, 5 / 16);
                spread(1, 1, 1 / 16);
            }
        }
    }
    return { width: w, height: h, pixels: Uint8ClampedArray.from(buf) };
}

function colorDistance(r: number, g: number, b: number, t: [number, number, number]): number {
    return Math.hypot(r - t[0], g - t[1], b - t[2]) / 441.673;
}

const PRESETS: Record<string, (r: number, g: number, b: number) => [number, number, number]> = {
    vintage: (r, g, b) => [r * 0.9 + 30, g * 0.85 + 20, b * 0.7 + 10],
    cool: (r, g, b) => [r * 0.9, g * 0.98, Math.min(255, b * 1.15 + 10)],
    warm: (r, g, b) => [Math.min(255, r * 1.12 + 10), g * 1.03, b * 0.85],
    noir: (r, g, b) => {
        const l = clamp((luma(r, g, b) - 128) * 1.5 + 128);
        return [l, l, l];
    },
    vivid: (r, g, b) => {
        const [h, s, l] = rgbToHsl(r, g, b);
        return hslToRgb(h, Math.min(1, s * 1.5), l);
    },
    faded: (r, g, b) => [r * 0.8 + 40, g * 0.8 + 40, b * 0.8 + 45],
    dramatic: (r, g, b) => [clamp((r - 128) * 1.4 + 120), clamp((g - 128) * 1.4 + 120), clamp((b - 128) * 1.4 + 125)],
};

export const FILTER_PRESETS = Object.keys(PRESETS);

/** Film-style colour grades: per-channel tone curves applied after a saturation change. */
const GRADES: Record<string, { sat: number; curve: (v: number, c: number) => number }> = {
    "teal-orange": { sat: 1.15, curve: (v, c) => (c === 0 ? v * 1.08 + 6 : c === 2 ? (v < 128 ? v * 1.12 + 8 : v * 0.9 + 6) : v * 1.02) },
    cinematic: { sat: 0.9, curve: (v, c) => 0.85 * v + 18 + (c === 2 ? 10 : 0) },
    matte: { sat: 0.85, curve: (v) => 28 + v * 0.82 },
    "bleach-bypass": { sat: 0.45, curve: (v) => Math.min(255, Math.max(0, (v - 128) * 1.35 + 128)) },
    "cross-process": { sat: 1.25, curve: (v, c) => (c === 0 ? Math.min(255, v * 1.15) : c === 1 ? v * 1.05 + 8 : v * 0.75 + 40) },
    sunset: { sat: 1.1, curve: (v, c) => (c === 0 ? Math.min(255, v * 1.12 + 12) : c === 1 ? v * 0.98 + 4 : v * 0.82) },
    "cold-steel": { sat: 0.7, curve: (v, c) => (c === 2 ? Math.min(255, v * 1.1 + 12) : v * 0.95) },
    "kodachrome-style": { sat: 1.3, curve: (v) => Math.min(255, Math.max(0, (v - 128) * 1.15 + 132)) },
};

export const GRADE_NAMES = Object.keys(GRADES);

function resizeBilinear(img: RgbaImage, tw: number, th: number): RgbaImage {
    const { width: w, height: h } = img;
    // Box-filter down first when shrinking a lot, so the bilinear step does not alias.
    let src = img;
    while (src.width / 2 >= tw && src.height / 2 >= th) {
        const nw = Math.floor(src.width / 2), nh = Math.floor(src.height / 2);
        const out = new Uint8ClampedArray(nw * nh * 4);
        for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) for (let c = 0; c < 4; c++) {
            const at = (xx: number, yy: number) => src.pixels[(yy * src.width + xx) * 4 + c];
            out[(y * nw + x) * 4 + c] = (at(2 * x, 2 * y) + at(2 * x + 1, 2 * y) + at(2 * x, 2 * y + 1) + at(2 * x + 1, 2 * y + 1)) / 4;
        }
        src = { width: nw, height: nh, pixels: out };
    }
    void w;
    void h;
    const out = new Uint8ClampedArray(tw * th * 4);
    const sx = src.width / tw, sy = src.height / th;
    for (let y = 0; y < th; y++) {
        const fy = Math.min(src.height - 1, Math.max(0, (y + 0.5) * sy - 0.5));
        const y0 = Math.floor(fy), y1 = Math.min(src.height - 1, y0 + 1), dy = fy - y0;
        for (let x = 0; x < tw; x++) {
            const fx = Math.min(src.width - 1, Math.max(0, (x + 0.5) * sx - 0.5));
            const x0 = Math.floor(fx), x1 = Math.min(src.width - 1, x0 + 1), dx = fx - x0;
            for (let c = 0; c < 4; c++) {
                const p = (xx: number, yy: number) => src.pixels[(yy * src.width + xx) * 4 + c];
                out[(y * tw + x) * 4 + c] = (p(x0, y0) * (1 - dx) + p(x1, y0) * dx) * (1 - dy) + (p(x0, y1) * (1 - dx) + p(x1, y1) * dx) * dy;
            }
        }
    }
    return { width: tw, height: th, pixels: out };
}

function pad(img: RgbaImage, left: number, top: number, right: number, bottom: number, color: [number, number, number, number]): RgbaImage {
    const w = img.width + left + right, h = img.height + top + bottom;
    const out = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < out.length; i += 4) out.set(color, i);
    for (let y = 0; y < img.height; y++) out.set(img.pixels.subarray(y * img.width * 4, (y + 1) * img.width * 4), ((y + top) * w + left) * 4);
    return { width: w, height: h, pixels: out };
}

export function applyFilter(name: FilterName, img: RgbaImage, p: FilterParams = {}): RgbaImage {
    if (img.width * img.height * 4 !== img.pixels.length) throw new Error("Pixel buffer does not match the image size.");
    switch (name) {
        case "none":
            return { ...img, pixels: new Uint8ClampedArray(img.pixels) };
        case "grayscale": {
            const k = num(p, "amount", 100) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const l = luma(r, g, b);
                return [r + (l - r) * k, g + (l - g) * k, b + (l - b) * k, a];
            });
        }
        case "sepia": {
            const k = num(p, "amount", 100) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const sr = clamp(0.393 * r + 0.769 * g + 0.189 * b);
                const sg = clamp(0.349 * r + 0.686 * g + 0.168 * b);
                const sb = clamp(0.272 * r + 0.534 * g + 0.131 * b);
                return [r + (sr - r) * k, g + (sg - g) * k, b + (sb - b) * k, a];
            });
        }
        case "invert":
            return mapPixels(img, (r, g, b, a) => [255 - r, 255 - g, 255 - b, a]);
        case "solarize": {
            const t = num(p, "threshold", 128);
            return mapPixels(img, (r, g, b, a) => [r > t ? 255 - r : r, g > t ? 255 - g : g, b > t ? 255 - b : b, a]);
        }
        case "posterize": {
            const levels = Math.max(2, Math.min(32, Math.round(num(p, "levels", 4))));
            const step = 255 / (levels - 1);
            const q = (v: number) => Math.round(Math.round(v / step) * step);
            return mapPixels(img, (r, g, b, a) => [q(r), q(g), q(b), a]);
        }
        case "threshold": {
            const t = num(p, "level", 128);
            return mapPixels(img, (r, g, b, a) => {
                const v = luma(r, g, b) >= t ? 255 : 0;
                return [v, v, v, a];
            });
        }
        case "gamma": {
            const g0 = Math.max(0.1, Math.min(10, num(p, "gamma", 1)));
            const lut = new Uint8ClampedArray(256).map((_, i) => 255 * (i / 255) ** (1 / g0));
            return mapPixels(img, (r, g, b, a) => [lut[r], lut[g], lut[b], a]);
        }
        case "hue-shift": {
            const deg = num(p, "degrees", 90);
            const sat = num(p, "saturation", 100) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const [h, s, l] = rgbToHsl(r, g, b);
                const [nr, ng, nb] = hslToRgb((((h + deg) % 360) + 360) % 360, Math.min(1, s * sat), l);
                return [nr, ng, nb, a];
            });
        }
        case "colorize": {
            const [tr, tg, tb] = parseHex(String(p.color ?? "#ff6600"));
            const k = num(p, "amount", 60) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const l = luma(r, g, b) / 255;
                return [r + (tr * l - r) * k, g + (tg * l - g) * k, b + (tb * l - b) * k, a];
            });
        }
        case "duotone": {
            const d = parseHex(String(p.dark ?? "#1e3a8a"));
            const l = parseHex(String(p.light ?? "#fbbf24"));
            return mapPixels(img, (r, g, b, a) => {
                const t = luma(r, g, b) / 255;
                return [d[0] + (l[0] - d[0]) * t, d[1] + (l[1] - d[1]) * t, d[2] + (l[2] - d[2]) * t, a];
            });
        }
        case "vignette": {
            const strength = num(p, "strength", 60) / 100;
            const size = Math.max(0.05, num(p, "size", 60) / 100);
            const { width: w, height: h } = img;
            const cx = w / 2, cy = h / 2, maxD = Math.hypot(cx, cy);
            return mapPixels(img, (r, g, b, a, i) => {
                const x = i % w, y = Math.floor(i / w);
                const d = Math.hypot(x - cx, y - cy) / maxD;
                const f = d <= size ? 1 : 1 - strength * Math.min(1, ((d - size) / (1 - size)) ** 2);
                return [r * f, g * f, b * f, a];
            });
        }
        case "film-grain": {
            const amount = num(p, "amount", 25);
            const rnd = seeded(num(p, "seed", 7));
            const mono = p.mono !== false && p.mono !== "false";
            return mapPixels(img, (r, g, b, a) => {
                const n = (rnd() - 0.5) * 2 * amount;
                return mono ? [r + n, g + n, b + n, a] : [r + n, g + (rnd() - 0.5) * 2 * amount, b + (rnd() - 0.5) * 2 * amount, a];
            });
        }
        case "blur":
            return blurPixels(img, num(p, "radius", 4));
        case "sharpen": {
            const amount = num(p, "amount", 80) / 100;
            const blurred = blurPixels(img, Math.max(1, num(p, "radius", 1)));
            return mapPixels(img, (r, g, b, a, i) => {
                const j = i * 4;
                return [r + (r - blurred.pixels[j]) * amount * 2, g + (g - blurred.pixels[j + 1]) * amount * 2, b + (b - blurred.pixels[j + 2]) * amount * 2, a];
            });
        }
        case "emboss": {
            const k = num(p, "strength", 100) / 100;
            const gray = p.gray !== false && p.gray !== "false";
            const kernel = [-2, -1, 0, -1, 0, 1, 0, 1, 2].map((v) => v * k);
            // Grey emboss: edges around a 128 mid-grey. Colour emboss: edges added on top of the image.
            if (!gray) kernel[4] += 1;
            return convolve(img, kernel, gray ? 128 : 0, gray);
        }
        case "edge-detection":
            return sobel(img, num(p, "strength", 100) / 100, p.invert === true || p.invert === "true");
        case "pixelate": {
            const size = Math.max(2, Math.round(num(p, "size", 10)));
            const { width: w, height: h, pixels: src } = img;
            const out = new Uint8ClampedArray(src.length);
            for (let by = 0; by < h; by += size) {
                for (let bx = 0; bx < w; bx += size) {
                    const acc = [0, 0, 0, 0];
                    let n = 0;
                    for (let y = by; y < Math.min(h, by + size); y++) for (let x = bx; x < Math.min(w, bx + size); x++) {
                        const i = (y * w + x) * 4;
                        for (let c = 0; c < 4; c++) acc[c] += src[i + c];
                        n++;
                    }
                    for (let y = by; y < Math.min(h, by + size); y++) for (let x = bx; x < Math.min(w, bx + size); x++) {
                        const i = (y * w + x) * 4;
                        for (let c = 0; c < 4; c++) out[i + c] = acc[c] / n;
                    }
                }
            }
            const levels = Math.round(num(p, "levels", 0));
            return levels >= 2 ? applyFilter("posterize", { width: w, height: h, pixels: out }, { levels }) : { width: w, height: h, pixels: out };
        }
        case "sketch": {
            const gray = applyFilter("grayscale", img, { amount: 100 });
            const inverted = applyFilter("invert", gray);
            const blurred = blurPixels(inverted, Math.max(1, num(p, "detail", 8)));
            return mapPixels(gray, (r, _g, _b, a, i) => {
                const bl = blurred.pixels[i * 4];
                const v = bl >= 255 ? 255 : clamp((r * 255) / (255 - bl));
                return [v, v, v, a];
            });
        }
        case "dither":
            return dither(img, Math.max(2, Math.min(16, Math.round(num(p, "levels", 2)))), p.color === true || p.color === "true");
        case "remove-white": {
            const t = num(p, "threshold", 235);
            const soft = Math.max(1, num(p, "softness", 20));
            return mapPixels(img, (r, g, b, a) => {
                const m = Math.min(r, g, b);
                const alpha = m >= t ? 0 : m > t - soft ? ((t - m) / soft) * a : a;
                return [r, g, b, alpha];
            });
        }
        case "remove-color": {
            const target = p.color ? parseHex(String(p.color)) : [img.pixels[0], img.pixels[1], img.pixels[2]] as [number, number, number];
            const tol = num(p, "tolerance", 15) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const d = colorDistance(r, g, b, target);
                return [r, g, b, d <= tol ? 0 : d <= tol * 1.5 ? (a * (d - tol)) / (tol * 0.5 || 1) : a];
            });
        }
        case "replace-color": {
            const from = parseHex(String(p.from ?? "#ff0000"));
            const to = parseHex(String(p.to ?? "#0000ff"));
            const tol = num(p, "tolerance", 20) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const d = colorDistance(r, g, b, from);
                if (d > tol) return [r, g, b, a];
                const k = 1 - d / (tol || 1) * 0.5;
                const lr = luma(r, g, b) / Math.max(1, luma(...from));
                return [r + (to[0] * lr - r) * k, g + (to[1] * lr - g) * k, b + (to[2] * lr - b) * k, a];
            });
        }
        case "square": {
            const { width: w, height: h, pixels: src } = img;
            const mode = String(p.mode ?? "pad");
            if (mode === "crop") {
                const s = Math.min(w, h);
                const ox = Math.floor((w - s) / 2), oy = Math.floor((h - s) / 2);
                const out = new Uint8ClampedArray(s * s * 4);
                for (let y = 0; y < s; y++) out.set(src.subarray(((y + oy) * w + ox) * 4, ((y + oy) * w + ox + s) * 4), y * s * 4);
                return { width: s, height: s, pixels: out };
            }
            const s = Math.max(w, h);
            const bg = String(p.background ?? "transparent") === "transparent" ? [0, 0, 0, 0] : [...parseHex(String(p.background)), 255];
            const out = new Uint8ClampedArray(s * s * 4);
            for (let i = 0; i < out.length; i += 4) out.set(bg, i);
            const ox = Math.floor((s - w) / 2), oy = Math.floor((s - h) / 2);
            for (let y = 0; y < h; y++) out.set(src.subarray(y * w * 4, (y + 1) * w * 4), ((y + oy) * s + ox) * 4);
            return { width: s, height: s, pixels: out };
        }
        case "rounded-corners": {
            const { width: w, height: h } = img;
            const rad = Math.min(w, h) / 2 * Math.min(100, Math.max(0, num(p, "radius", 15))) / 100;
            return mapPixels(img, (r, g, b, a, i) => {
                const x = i % w + 0.5, y = Math.floor(i / w) + 0.5;
                const cx = x < rad ? rad : x > w - rad ? w - rad : x;
                const cy = y < rad ? rad : y > h - rad ? h - rad : y;
                const d = Math.hypot(x - cx, y - cy);
                const cover = d <= rad - 0.5 ? 1 : d >= rad + 0.5 ? 0 : rad + 0.5 - d;
                return [r, g, b, a * cover];
            });
        }
        case "rotate": {
            const turns = (((Math.round(num(p, "degrees", 90) / 90) % 4) + 4) % 4);
            let cur = img;
            for (let t = 0; t < turns; t++) {
                const { width: w, height: h, pixels: src } = cur;
                const out = new Uint8ClampedArray(src.length);
                for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                    const si = (y * w + x) * 4;
                    const di = (x * h + (h - 1 - y)) * 4;
                    out[di] = src[si];
                    out[di + 1] = src[si + 1];
                    out[di + 2] = src[si + 2];
                    out[di + 3] = src[si + 3];
                }
                cur = { width: h, height: w, pixels: out };
            }
            return turns ? cur : { ...img, pixels: new Uint8ClampedArray(img.pixels) };
        }
        case "flip": {
            const { width: w, height: h, pixels: src } = img;
            const vertical = String(p.direction ?? "horizontal") === "vertical";
            const out = new Uint8ClampedArray(src.length);
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                const si = (y * w + x) * 4;
                const di = vertical ? ((h - 1 - y) * w + x) * 4 : (y * w + (w - 1 - x)) * 4;
                out[di] = src[si];
                out[di + 1] = src[si + 1];
                out[di + 2] = src[si + 2];
                out[di + 3] = src[si + 3];
            }
            return { width: w, height: h, pixels: out };
        }
        case "crop-ratio":
        case "background":
        case "window":
        case "device":
        case "split":
        case "social":
        case "profile":
        case "signature":
        case "studio":
            return applyFrame(name, img, p);
        case "cvd": {
            // Machado et al. (2009) matrices at full severity, applied in linear RGB.
            const M: Record<string, number[]> = {
                protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
                deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
                tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
                achromatopsia: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
            };
            const m = M[String(p.type ?? "deuteranopia")];
            if (!m) throw new Error("Choose a colour vision type.");
            const k = num(p, "severity", 100) / 100;
            const toLin = new Float64Array(256).map((_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
            const toSrgb = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(0, v) ** (1 / 2.4) - 0.055);
            return mapPixels(img, (r, g, b, a) => {
                const [lr, lg, lb] = [toLin[r], toLin[g], toLin[b]];
                const out = [0, 1, 2].map((row) => m[row * 3] * lr + m[row * 3 + 1] * lg + m[row * 3 + 2] * lb);
                return [toSrgb(lr + (out[0] - lr) * k), toSrgb(lg + (out[1] - lg) * k), toSrgb(lb + (out[2] - lb) * k), a];
            });
        }
        case "white-balance": {
            let sr = 0, sg = 0, sb = 0, nPx = 0;
            const px = img.pixels;
            for (let i = 0; i < px.length; i += 4) {
                if (px[i + 3] < 16) continue;
                const l = luma(px[i], px[i + 1], px[i + 2]);
                if (l < 10 || l > 245) continue;
                sr += px[i];
                sg += px[i + 1];
                sb += px[i + 2];
                nPx++;
            }
            if (!nPx) return { ...img, pixels: new Uint8ClampedArray(img.pixels) };
            const avg = (sr + sg + sb) / (3 * nPx);
            const k = num(p, "strength", 100) / 100;
            const [gr, gg, gb] = [avg / (sr / nPx), avg / (sg / nPx), avg / (sb / nPx)].map((g) => 1 + (g - 1) * k);
            return mapPixels(img, (r, g, b, a) => [r * gr, g * gg, b * gb, a]);
        }
        case "levels": {
            const black = num(p, "black", 0), white = Math.max(black + 1, num(p, "white", 255));
            const gam = Math.max(0.1, num(p, "gamma", 1));
            const outBlack = num(p, "outBlack", 0), outWhite = num(p, "outWhite", 255);
            const lut = new Uint8ClampedArray(256).map((_, i) => outBlack + (outWhite - outBlack) * Math.min(1, Math.max(0, (i - black) / (white - black))) ** (1 / gam));
            return mapPixels(img, (r, g, b, a) => [lut[r], lut[g], lut[b], a]);
        }
        case "grade": {
            const grade = GRADES[String(p.grade ?? "teal-orange")];
            if (!grade) throw new Error(`Unknown grade. Choose ${GRADE_NAMES.join(", ")}.`);
            const k = num(p, "amount", 100) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const [h, s, l] = rgbToHsl(r, g, b);
                const [sr, sg, sb] = hslToRgb(h, Math.min(1, s * grade.sat), l);
                const graded = [grade.curve(sr, 0), grade.curve(sg, 1), grade.curve(sb, 2)];
                return [r + (graded[0] - r) * k, g + (graded[1] - g) * k, b + (graded[2] - b) * k, a];
            });
        }
        case "denoise": {
            const rad = Math.max(1, Math.min(4, Math.round(num(p, "radius", 1))));
            const { width: w, height: h, pixels: src } = img;
            const out = new Uint8ClampedArray(src.length);
            const win: number[][] = [[], [], []];
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                win[0].length = win[1].length = win[2].length = 0;
                for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
                    const i = (Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))) * 4;
                    win[0].push(src[i]);
                    win[1].push(src[i + 1]);
                    win[2].push(src[i + 2]);
                }
                const o = (y * w + x) * 4;
                for (let c = 0; c < 3; c++) {
                    const sorted = win[c].sort((a, b) => a - b);
                    out[o + c] = sorted[sorted.length >> 1];
                }
                out[o + 3] = src[o + 3];
            }
            return { width: w, height: h, pixels: out };
        }
        case "chroma-key": {
            const key = parseHex(String(p.color ?? "#00ff00"));
            const tol = num(p, "tolerance", 30) / 100;
            const soft = Math.max(0.01, num(p, "softness", 10) / 100);
            const despill = p.despill !== false && p.despill !== "false";
            const dominant = key.indexOf(Math.max(...key));
            return mapPixels(img, (r, g, b, a) => {
                const d = colorDistance(r, g, b, key);
                const alpha = d <= tol ? 0 : d >= tol + soft ? a : (a * (d - tol)) / soft;
                const c = [r, g, b];
                if (despill && alpha > 0) {
                    const others = c.filter((_, i) => i !== dominant);
                    c[dominant] = Math.min(c[dominant], Math.max(...others));
                }
                return [c[0], c[1], c[2], alpha];
            });
        }
        case "circle": {
            const s = Math.min(img.width, img.height);
            const sq = applyFilter("square", img, { mode: "crop" });
            const rad = s / 2;
            return mapPixels(sq, (r, g, b, a, i) => {
                const x = (i % s) + 0.5 - rad, y = Math.floor(i / s) + 0.5 - rad;
                const d = Math.hypot(x, y);
                return [r, g, b, a * (d <= rad - 0.5 ? 1 : d >= rad + 0.5 ? 0 : rad + 0.5 - d)];
            });
        }
        case "border": {
            const t = Math.max(0, Math.round(Math.min(img.width, img.height) * num(p, "size", 4) / 100));
            const [r, g, b] = parseHex(String(p.color ?? "#ffffff"));
            const bordered = pad(img, t, t, t, t, [r, g, b, 255]);
            const radius = num(p, "radius", 0);
            return radius > 0 ? applyFilter("rounded-corners", bordered, { radius }) : bordered;
        }
        case "polaroid": {
            const side = Math.round(Math.min(img.width, img.height) * 0.06);
            const sq = String(p.square ?? "true") !== "false" ? applyFilter("square", img, { mode: "crop" }) : img;
            const [r, g, b] = parseHex(String(p.color ?? "#fafaf7"));
            return pad(sq, side, side, side, Math.round(side * 3.6), [r, g, b, 255]);
        }
        case "resize": {
            const mode = String(p.mode ?? "percent");
            let tw: number, th: number;
            if (mode === "percent") {
                const k = Math.max(1, Math.min(400, num(p, "percent", 50))) / 100;
                [tw, th] = [Math.max(1, Math.round(img.width * k)), Math.max(1, Math.round(img.height * k))];
            } else if (mode === "max") {
                const m = Math.max(1, num(p, "maxSide", 1600));
                const k = Math.min(1, m / Math.max(img.width, img.height));
                [tw, th] = [Math.max(1, Math.round(img.width * k)), Math.max(1, Math.round(img.height * k))];
            } else {
                const wIn = Math.round(num(p, "width", 0)), hIn = Math.round(num(p, "height", 0));
                if (wIn <= 0 && hIn <= 0) throw new Error("Enter a width, a height or both.");
                tw = wIn > 0 ? wIn : Math.round((img.width * hIn) / img.height);
                th = hIn > 0 && !(p.keepAspect !== false && p.keepAspect !== "false" && wIn > 0) ? hIn : Math.round((img.height * tw) / img.width);
            }
            if (tw * th > 40_000_000) throw new Error("The resized image would be larger than 40 megapixels.");
            return resizeBilinear(img, tw, th);
        }
        case "effect": {
            const map: Record<string, [FilterName, FilterParams]> = {
                sketch: ["sketch", { detail: 8 }], "pixel-art": ["pixelate", { size: 8, levels: 6 }], emboss: ["emboss", {}], edges: ["edge-detection", { invert: true }],
                poster: ["posterize", { levels: 4 }], noir: ["preset", { preset: "noir" }], vintage: ["preset", { preset: "vintage" }], dither: ["dither", { levels: 2 }],
                solarize: ["solarize", { threshold: 128 }], duotone: ["duotone", { dark: "#2d1b69", light: "#ff8fa3" }], vignette: ["vignette", { strength: 70 }], grain: ["film-grain", { amount: 30 }],
            };
            const choice = map[String(p.effect ?? "sketch")];
            if (!choice) throw new Error("Choose an effect.");
            return applyFilter(choice[0], img, choice[1]);
        }
        case "preset": {
            const fn = PRESETS[String(p.preset ?? "vintage")];
            if (!fn) throw new Error(`Unknown preset. Choose ${FILTER_PRESETS.join(", ")}.`);
            const k = num(p, "amount", 100) / 100;
            return mapPixels(img, (r, g, b, a) => {
                const [nr, ng, nb] = fn(r, g, b);
                return [r + (nr - r) * k, g + (ng - g) * k, b + (nb - b) * k, a];
            });
        }
    }
}

// ---------------------------------------------------------------- Text reports from pixels

export function histogram(img: RgbaImage): { r: number[]; g: number[]; b: number[]; l: number[] } {
    const r = new Array(256).fill(0), g = new Array(256).fill(0), b = new Array(256).fill(0), l = new Array(256).fill(0);
    const px = img.pixels;
    for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] === 0) continue;
        r[px[i]]++;
        g[px[i + 1]]++;
        b[px[i + 2]]++;
        l[Math.round(luma(px[i], px[i + 1], px[i + 2]))]++;
    }
    return { r, g, b, l };
}

export function histogramReport(img: RgbaImage): string {
    const h = histogram(img);
    const stats = (arr: number[]) => {
        const n = arr.reduce((s, v) => s + v, 0);
        if (!n) return { mean: 0, median: 0, min: 0, max: 0 };
        let acc = 0, median = 0;
        for (let i = 0; i < 256; i++) {
            acc += arr[i];
            if (acc >= n / 2) {
                median = i;
                break;
            }
        }
        return { mean: arr.reduce((s, v, i) => s + v * i, 0) / n, median, min: arr.findIndex((v) => v > 0), max: 255 - [...arr].reverse().findIndex((v) => v > 0) };
    };
    const bars = (arr: number[]) => {
        const buckets = Array.from({ length: 32 }, (_, k) => arr.slice(k * 8, k * 8 + 8).reduce((s, v) => s + v, 0));
        const peak = Math.max(...buckets, 1);
        return buckets.map((v) => " ▁▂▃▄▅▆▇█"[Math.round((v / peak) * 8)]).join("");
    };
    const lines = [`${img.width} × ${img.height} px (${(img.width * img.height).toLocaleString("en-US")} pixels)`, ""];
    for (const [key, label] of [["l", "Luminance"], ["r", "Red"], ["g", "Green"], ["b", "Blue"]] as const) {
        const s = stats(h[key]);
        lines.push(`${label.padEnd(10)} ${bars(h[key])}  mean ${s.mean.toFixed(1)}, median ${s.median}, range ${s.min}–${s.max}`);
    }
    const lumStats = stats(h.l);
    const clippedDark = (h.l[0] / Math.max(1, h.l.reduce((s, v) => s + v, 0))) * 100;
    const clippedLight = (h.l[255] / Math.max(1, h.l.reduce((s, v) => s + v, 0))) * 100;
    lines.push("", `Exposure: ${lumStats.mean < 85 ? "dark (under-exposed)" : lumStats.mean > 170 ? "bright (over-exposed)" : "balanced"}. Clipped shadows ${clippedDark.toFixed(2)}%, clipped highlights ${clippedLight.toFixed(2)}%.`);
    return lines.join("\n");
}

const ASCII_RAMPS: Record<string, string> = { standard: "@%#*+=-:. ", detailed: "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. ", blocks: "█▓▒░ " };

export function imageToAscii(img: RgbaImage, columns: number, ramp: string, invert: boolean): string {
    const cols = Math.max(10, Math.min(300, Math.round(columns)));
    const chars = ASCII_RAMPS[ramp] ?? ASCII_RAMPS.standard;
    const cell = img.width / cols;
    const rows = Math.max(1, Math.round(img.height / (cell * 2)));
    const out: string[] = [];
    for (let ry = 0; ry < rows; ry++) {
        let line = "";
        for (let cx = 0; cx < cols; cx++) {
            const x0 = Math.floor(cx * cell), x1 = Math.max(x0 + 1, Math.floor((cx + 1) * cell));
            const y0 = Math.floor(ry * cell * 2), y1 = Math.min(img.height, Math.max(y0 + 1, Math.floor((ry + 1) * cell * 2)));
            let sum = 0, n = 0;
            for (let y = y0; y < y1; y++) for (let x = x0; x < Math.min(img.width, x1); x++) {
                const i = (y * img.width + x) * 4;
                const a = img.pixels[i + 3] / 255;
                sum += luma(img.pixels[i], img.pixels[i + 1], img.pixels[i + 2]) * a + 255 * (1 - a);
                n++;
            }
            const v = n ? sum / n / 255 : 1;
            const t = invert ? 1 - v : v;
            line += chars[Math.min(chars.length - 1, Math.floor(t * chars.length))];
        }
        out.push(line.replace(/\s+$/, ""));
    }
    return out.join("\n");
}

/** Most common colours by mean-split box quantisation, with their share of visible pixels. */
export function dominantColors(img: RgbaImage, count: number): { hex: string; rgb: [number, number, number]; share: number }[] {
    const px: [number, number, number][] = [];
    const step = Math.max(1, Math.floor((img.width * img.height) / 60000));
    for (let i = 0; i < img.width * img.height; i += step) {
        const j = i * 4;
        if (img.pixels[j + 3] >= 128) px.push([img.pixels[j], img.pixels[j + 1], img.pixels[j + 2]]);
    }
    if (!px.length) throw new Error("The image has no visible pixels.");
    let boxes: [number, number, number][][] = [px];
    const target = Math.max(1, Math.min(16, Math.round(count)));
    while (boxes.length < target) {
        let bi = -1, bc = 0, br = -1;
        boxes.forEach((b, i) => {
            if (b.length < 2) return;
            for (let c = 0; c < 3; c++) {
                let mn = 255, mx = 0;
                for (const p of b) {
                    if (p[c] < mn) mn = p[c];
                    if (p[c] > mx) mx = p[c];
                }
                if (mx - mn > br) [br, bi, bc] = [mx - mn, i, c];
            }
        });
        if (bi < 0 || br <= 0) break;
        // Split at the channel mean so a box holding two clusters separates them cleanly.
        const box = boxes[bi].sort((a, b) => a[bc] - b[bc]);
        const mean = box.reduce((sum, p) => sum + p[bc], 0) / box.length;
        const cut = Math.min(box.length - 1, Math.max(1, box.findIndex((p) => p[bc] > mean)));
        boxes = [...boxes.slice(0, bi), box.slice(0, cut), box.slice(cut), ...boxes.slice(bi + 1)];
    }
    return boxes
        .map((b) => {
            const avg = [0, 1, 2].map((c) => Math.round(b.reduce((s, p) => s + p[c], 0) / b.length)) as [number, number, number];
            return { hex: `#${avg.map((v) => v.toString(16).padStart(2, "0")).join("")}`, rgb: avg, share: b.length / px.length };
        })
        .sort((a, b) => b.share - a.share);
}

export function paletteReport(img: RgbaImage, count: number, format: string): string {
    const colors = dominantColors(img, count);
    if (format === "css") return [":root {", ...colors.map((c, i) => `    --color-${i + 1}: ${c.hex};`), "}"].join("\n");
    if (format === "json") return JSON.stringify(colors.map((c) => c.hex), null, 2);
    if (format === "tailwind") return `colors: {\n${colors.map((c, i) => `    "palette-${i + 1}": "${c.hex}",`).join("\n")}\n}`;
    return colors.map((c) => `${c.hex}  rgb(${c.rgb.join(", ")})  ${(c.share * 100).toFixed(1)}%`).join("\n");
}
