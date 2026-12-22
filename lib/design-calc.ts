/**
 * DOM-free design calculators for CalculatorTool: CSS units, scales, clamp(),
 * colour conversion, contrast, mixing, colour temperature and palettes.
 */
import type { CalcResult, CalcRow } from "@/lib/finance-calc";

type Fields = Record<string, string>;

function run(fn: () => CalcRow[] | { rows: CalcRow[]; note?: string }): CalcResult {
    try {
        const out = fn();
        return Array.isArray(out) ? { ok: true, rows: out } : { ok: true, ...out };
    } catch (error) {
        if (error instanceof Error && !(error instanceof TypeError)) return { ok: false, error: error.message };
        throw error;
    }
}

function num(fields: Fields, key: string, label: string, opts: { min?: number; max?: number; positive?: boolean; optional?: boolean } = {}): number {
    const raw = (fields[key] ?? "").replace(/[\s,]|px$|rem$|em$|%$/g, "");
    if (raw === "") {
        if (opts.optional) return Number.NaN;
        throw new Error(`Enter a value for ${label}.`);
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) throw new Error(`${label} must be a number.`);
    if (opts.positive && value <= 0) throw new Error(`${label} must be greater than 0.`);
    if (opts.min !== undefined && value < opts.min) throw new Error(`${label} must be at least ${opts.min}.`);
    if (opts.max !== undefined && value > opts.max) throw new Error(`${label} must be at most ${opts.max}.`);
    return value;
}

const r = (v: number, d = 4) => String(Number(v.toFixed(d)));

// ---------------------------------------------------------------- CSS units

export function pxRemEm(fields: Fields): CalcResult {
    return run(() => {
        const value = num(fields, "value", "Value");
        const base = num(fields, "base", "Root font size", { positive: true });
        const unit = fields.unit || "px";
        const px = unit === "px" ? value : unit === "pt" ? (value * 96) / 72 : unit === "%" ? (value / 100) * base : value * base;
        return [
            { label: "Pixels", value: `${r(px)}px`, primary: unit !== "px" },
            { label: "rem", value: `${r(px / base)}rem`, primary: unit === "px" },
            { label: "em (same base)", value: `${r(px / base)}em` },
            { label: "Points", value: `${r((px * 72) / 96)}pt` },
            { label: "Percent of base", value: `${r((px / base) * 100, 2)}%` },
        ];
    });
}

export function viewportUnits(fields: Fields): CalcResult {
    return run(() => {
        const px = num(fields, "px", "Size in pixels");
        const w = num(fields, "width", "Viewport width", { positive: true });
        const h = num(fields, "height", "Viewport height", { positive: true });
        return [
            { label: "vw", value: `${r((px / w) * 100)}vw`, primary: true },
            { label: "vh", value: `${r((px / h) * 100)}vh` },
            { label: "vmin", value: `${r((px / Math.min(w, h)) * 100)}vmin` },
            { label: "vmax", value: `${r((px / Math.max(w, h)) * 100)}vmax` },
            { label: "1vw at this width", value: `${r(w / 100)}px` },
        ];
    });
}

export function clampCss(fields: Fields): CalcResult {
    return run(() => {
        const minSize = num(fields, "minSize", "Minimum size (px)", { positive: true });
        const maxSize = num(fields, "maxSize", "Maximum size (px)", { positive: true });
        const minVw = num(fields, "minViewport", "Minimum viewport (px)", { positive: true });
        const maxVw = num(fields, "maxViewport", "Maximum viewport (px)", { positive: true });
        const base = num(fields, "base", "Root font size", { positive: true, optional: true });
        const root = Number.isFinite(base) ? base : 16;
        if (maxVw <= minVw) throw new Error("Maximum viewport must be larger than the minimum viewport.");
        const slope = (maxSize - minSize) / (maxVw - minVw);
        const intercept = minSize - slope * minVw;
        const rem = (px: number) => `${r(px / root)}rem`;
        const lo = Math.min(minSize, maxSize);
        const hi = Math.max(minSize, maxSize);
        const preferred = `${rem(intercept)} + ${r(slope * 100)}vw`.replace("+ -", "- ");
        return {
            rows: [
                { label: "CSS", value: `clamp(${rem(lo)}, ${preferred}, ${rem(hi)})`, primary: true },
                { label: "In pixels", value: `clamp(${r(lo)}px, ${r(intercept)}px + ${r(slope * 100)}vw, ${r(hi)}px)` },
                { label: "Size at 375px", value: `${r(Math.min(hi, Math.max(lo, intercept + slope * 375)), 2)}px` },
                { label: "Size at 768px", value: `${r(Math.min(hi, Math.max(lo, intercept + slope * 768)), 2)}px` },
                { label: "Size at 1440px", value: `${r(Math.min(hi, Math.max(lo, intercept + slope * 1440)), 2)}px` },
            ],
            note: "Using rem keeps the value responsive to the user's browser font size.",
        };
    });
}

const RATIOS: Record<string, number> = { "1.067": 1.067, "1.125": 1.125, "1.2": 1.2, "1.25": 1.25, "1.333": 1.333, "1.414": 1.414, "1.5": 1.5, "1.618": 1.618 };

export function typeScale(fields: Fields): CalcResult {
    return run(() => {
        const base = num(fields, "base", "Base size (px)", { positive: true });
        const ratio = RATIOS[fields.ratio] ?? num(fields, "ratio", "Ratio", { positive: true });
        const up = num(fields, "up", "Steps up", { min: 0, max: 12 });
        const down = num(fields, "down", "Steps down", { min: 0, max: 6 });
        const names = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl", "10xl", "11xl"];
        const rows: CalcRow[] = [];
        for (let i = Math.round(up); i >= -Math.round(down); i--) {
            const px = base * ratio ** i;
            const name = i >= 0 ? names[i + 2] ?? `step ${i}` : i === -1 ? "sm" : i === -2 ? "xs" : `step ${i}`;
            rows.push({ label: `${name} (step ${i})`, value: `${r(px, 2)}px · ${r(px / 16, 4)}rem`, primary: i === 0 });
        }
        return rows;
    });
}

export function spacingScale(fields: Fields): CalcResult {
    return run(() => {
        const base = num(fields, "base", "Base unit (px)", { positive: true });
        const steps = num(fields, "steps", "Steps", { min: 1, max: 30 });
        const mode = fields.mode || "linear";
        const rows: CalcRow[] = [];
        const fib = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368, 75025, 121393, 196418, 317811, 514229, 832040, 1346269];
        for (let i = 1; i <= Math.round(steps); i++) {
            const px = mode === "geometric" ? base * 2 ** (i - 1) : mode === "fibonacci" ? base * fib[i - 1] : base * i;
            rows.push({ label: `space-${i}`, value: `${r(px, 2)}px · ${r(px / 16)}rem` });
        }
        return rows;
    });
}

export function goldenRatio(fields: Fields): CalcResult {
    return run(() => {
        const phi = (1 + Math.sqrt(5)) / 2;
        const a = num(fields, "value", "Value", { positive: true });
        return [
            { label: "Larger section (a ÷ φ)", value: r(a / phi, 4), primary: true },
            { label: "Smaller section (a ÷ φ²)", value: r(a / phi ** 2, 4), primary: true },
            { label: "Value × φ", value: r(a * phi, 4) },
            { label: "Value ÷ φ", value: r(a / phi, 4) },
            { label: "Golden rectangle height for this width", value: r(a / phi, 4) },
            { label: "φ", value: phi.toFixed(10) },
        ];
    });
}

export function gridSnap(fields: Fields): CalcResult {
    return run(() => {
        const value = num(fields, "value", "Value");
        const grid = num(fields, "grid", "Grid size", { positive: true });
        const offset = num(fields, "offset", "Offset", { optional: true });
        const o = Number.isFinite(offset) ? offset : 0;
        const k = (value - o) / grid;
        const nearest = Math.round(k) * grid + o;
        return [
            { label: "Nearest", value: r(nearest), primary: true },
            { label: "Snap down", value: r(Math.floor(k) * grid + o) },
            { label: "Snap up", value: r(Math.ceil(k) * grid + o) },
            { label: "Distance to nearest", value: r(Math.abs(value - nearest)) },
            { label: "Grid steps", value: r(k, 3) },
        ];
    });
}

// ---------------------------------------------------------------- Colour

export type Rgb = [number, number, number, number];

const NAMED: Record<string, string> = { black: "#000000", white: "#ffffff", red: "#ff0000", green: "#008000", blue: "#0000ff", yellow: "#ffff00", cyan: "#00ffff", magenta: "#ff00ff", gray: "#808080", grey: "#808080", orange: "#ffa500", purple: "#800080", pink: "#ffc0cb", brown: "#a52a2a", navy: "#000080", teal: "#008080", olive: "#808000", maroon: "#800000", lime: "#00ff00", silver: "#c0c0c0", gold: "#ffd700", indigo: "#4b0082", violet: "#ee82ee", coral: "#ff7f50", salmon: "#fa8072", tomato: "#ff6347", crimson: "#dc143c", turquoise: "#40e0d0", skyblue: "#87ceeb", rebeccapurple: "#663399" };

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
}

export function parseColor(input: string): Rgb {
    const s = input.trim().toLowerCase();
    if (!s) throw new Error("Enter a colour such as #1e90ff, rgb(30 144 255) or hsl(210 100% 56%).");
    if (NAMED[s]) return parseColor(NAMED[s]);
    let m = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(s);
    if (m) {
        let h = m[1];
        if (h.length <= 4) h = [...h].map((c) => c + c).join("");
        const n = [0, 2, 4, 6].map((i) => parseInt(h.slice(i, i + 2) || "ff", 16));
        return [n[0], n[1], n[2], n[3] / 255];
    }
    const nums = (body: string) => body.split(/[\s,/]+/).filter(Boolean);
    m = /^rgba?\((.+)\)$/.exec(s);
    if (m) {
        const p = nums(m[1]);
        if (p.length < 3) throw new Error("rgb() needs three values.");
        const ch = p.slice(0, 3).map((v) => (v.endsWith("%") ? (parseFloat(v) / 100) * 255 : parseFloat(v)));
        const alpha = p[3] === undefined ? 1 : p[3].endsWith("%") ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
        if ([...ch, alpha].some((v) => !Number.isFinite(v))) throw new Error("rgb() values must be numbers.");
        return [...(ch.map((v) => Math.max(0, Math.min(255, v))) as [number, number, number]), Math.max(0, Math.min(1, alpha))];
    }
    m = /^hsla?\((.+)\)$/.exec(s);
    if (m) {
        const p = nums(m[1]);
        const h = parseFloat(p[0]);
        const sat = parseFloat(p[1]) / 100;
        const light = parseFloat(p[2]) / 100;
        if ([h, sat, light].some((v) => !Number.isFinite(v))) throw new Error("hsl() needs hue, saturation % and lightness %.");
        const alpha = p[3] === undefined ? 1 : p[3].endsWith("%") ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
        return [...hslToRgb(((h % 360) + 360) % 360, Math.min(1, Math.max(0, sat)), Math.min(1, Math.max(0, light))), alpha];
    }
    throw new Error(`"${input.trim()}" is not a colour I understand. Use hex, rgb(), hsl() or a CSS colour name.`);
}

export const toHex = ([rr, g, b, a]: Rgb) => `#${[rr, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}${a < 1 ? Math.round(a * 255).toString(16).padStart(2, "0") : ""}`;

export function rgbToHsl([rr, g, b]: Rgb): [number, number, number] {
    const [x, y, z] = [rr / 255, g / 255, b / 255];
    const max = Math.max(x, y, z);
    const min = Math.min(x, y, z);
    const l = (max + min) / 2;
    const d = max - min;
    if (!d) return [0, 0, l * 100];
    const s = d / (1 - Math.abs(2 * l - 1));
    let h = max === x ? ((y - z) / d) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
    h = (h * 60 + 360) % 360;
    return [h, s * 100, l * 100];
}

const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export function luminance([rr, g, b]: Rgb): number {
    return 0.2126 * lin(rr) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
    const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
}

function oklch([rr, g, b]: Rgb): [number, number, number] {
    const [R, G, B] = [lin(rr), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [L, Math.sqrt(A * A + Bb * Bb), ((Math.atan2(Bb, A) * 180) / Math.PI + 360) % 360];
}

export function colorConvert(fields: Fields): CalcResult {
    return run(() => {
        const c = parseColor(fields.color ?? "");
        const [h, s, l] = rgbToHsl(c);
        const [rr, g, b] = c.map(Math.round);
        const max = Math.max(rr, g, b) / 255;
        const v = max * 100;
        const sv = max === 0 ? 0 : (1 - Math.min(rr, g, b) / 255 / max) * 100;
        const k = 1 - max;
        const cmyk = k === 1 ? [0, 0, 0, 100] : [rr, g, b].map((x) => ((1 - x / 255 - k) / (1 - k)) * 100).concat(k * 100);
        const [L, C, H] = oklch(c);
        const alpha = c[3] < 1 ? ` / ${r(c[3], 2)}` : "";
        return [
            { label: "HEX", value: toHex(c), primary: true },
            { label: "RGB", value: `rgb(${rr} ${g} ${b}${alpha})`, primary: true },
            { label: "HSL", value: `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}%${alpha})`, primary: true },
            { label: "HSV / HSB", value: `${Math.round(h)}°, ${Math.round(sv)}%, ${Math.round(v)}%` },
            { label: "CMYK", value: cmyk.map((x) => `${Math.round(x)}%`).join(", ") },
            { label: "OKLCH", value: `oklch(${r(L * 100, 2)}% ${r(C, 4)} ${r(H, 2)}${alpha})` },
            { label: "Relative luminance", value: r(luminance(c), 4) },
        ];
    });
}

const grade = (ratio: number, need: number) => (ratio >= need ? "Pass" : "Fail");

export function contrastCheck(fields: Fields): CalcResult {
    return run(() => {
        const fg = parseColor(fields.foreground ?? "");
        const bg = parseColor(fields.background ?? "");
        const ratio = contrastRatio(fg, bg);
        return {
            rows: [
                { label: "Contrast ratio", value: `${ratio.toFixed(2)}:1`, primary: true },
                { label: "WCAG AA, normal text (4.5:1)", value: grade(ratio, 4.5) },
                { label: "WCAG AA, large text (3:1)", value: grade(ratio, 3) },
                { label: "WCAG AAA, normal text (7:1)", value: grade(ratio, 7) },
                { label: "WCAG AAA, large text (4.5:1)", value: grade(ratio, 4.5) },
                { label: "UI components and graphics (3:1)", value: grade(ratio, 3) },
            ],
            note: fg[3] < 1 || bg[3] < 1 ? "Transparency is ignored; colours are treated as opaque." : "Large text is 24px, or 18.66px bold, and larger.",
        };
    });
}

export function mixColors(fields: Fields): CalcResult {
    return run(() => {
        const a = parseColor(fields.color1 ?? "");
        const b = parseColor(fields.color2 ?? "");
        const w = num(fields, "weight", "Amount of colour 2 (%)", { min: 0, max: 100 }) / 100;
        const space = fields.space || "srgb";
        let mixed: Rgb;
        if (space === "linear") {
            const toS = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255;
            mixed = [0, 1, 2].map((i) => toS(lin(a[i]) * (1 - w) + lin(b[i]) * w)).concat(a[3] * (1 - w) + b[3] * w) as Rgb;
        } else mixed = [0, 1, 2, 3].map((i) => a[i] * (1 - w) + b[i] * w) as Rgb;
        const steps = [0, 0.25, 0.5, 0.75, 1].map((t) => toHex([0, 1, 2, 3].map((i) => a[i] * (1 - t) + b[i] * t) as Rgb));
        return [
            { label: "Mixed colour", value: toHex(mixed), primary: true },
            { label: "RGB", value: `rgb(${mixed.slice(0, 3).map(Math.round).join(" ")})` },
            { label: "CSS", value: `color-mix(in ${space === "linear" ? "srgb-linear" : "srgb"}, ${toHex(a)} ${r((1 - w) * 100, 1)}%, ${toHex(b)})` },
            { label: "Blend steps", value: steps.join("  ") },
        ];
    });
}

export function kelvinToRgb(kelvin: number): Rgb {
    const t = kelvin / 100;
    const clamp = (v: number) => Math.max(0, Math.min(255, v));
    const red = t <= 66 ? 255 : clamp(329.698727446 * (t - 60) ** -0.1332047592);
    const green = t <= 66 ? clamp(99.4708025861 * Math.log(t) - 161.1195681661) : clamp(288.1221695283 * (t - 60) ** -0.0755148492);
    const blue = t >= 66 ? 255 : t <= 19 ? 0 : clamp(138.5177312231 * Math.log(t - 10) - 305.0447927307);
    return [red, green, blue, 1];
}

export function colorTemperature(fields: Fields): CalcResult {
    return run(() => {
        const k = num(fields, "kelvin", "Colour temperature (K)", { min: 1000, max: 40000 });
        const c = kelvinToRgb(k);
        const desc = k < 2000 ? "candlelight" : k < 3000 ? "warm white (incandescent)" : k < 4000 ? "soft white (halogen)" : k < 5000 ? "neutral white" : k < 6500 ? "daylight" : k < 8000 ? "cool daylight / overcast" : "blue sky";
        return [
            { label: "HEX", value: toHex(c), primary: true },
            { label: "RGB", value: `rgb(${c.slice(0, 3).map(Math.round).join(" ")})` },
            { label: "Mired", value: r(1e6 / k, 1) },
            { label: "Looks like", value: desc },
        ];
    });
}

export function palette(fields: Fields): CalcResult {
    return run(() => {
        const base = parseColor(fields.color ?? "");
        const [h, s, l] = rgbToHsl(base);
        const at = (dh: number, ss = s, ll = l) => toHex([...hslToRgb((((h + dh) % 360) + 360) % 360, ss / 100, ll / 100), 1]);
        const shades = [95, 85, 70, 55, 40, 28, 18].map((lv) => at(0, s, lv));
        return [
            { label: "Base", value: toHex(base), primary: true },
            { label: "Complementary", value: at(180) },
            { label: "Analogous", value: [at(-30), at(30)].join("  ") },
            { label: "Triadic", value: [at(120), at(240)].join("  ") },
            { label: "Split complementary", value: [at(150), at(210)].join("  ") },
            { label: "Tetradic", value: [at(90), at(180), at(270)].join("  ") },
            { label: "Tints and shades", value: shades.join("  ") },
            { label: "Readable text on base", value: contrastRatio(base, [255, 255, 255, 1]) >= contrastRatio(base, [0, 0, 0, 1]) ? "#ffffff" : "#000000" },
        ];
    });
}
