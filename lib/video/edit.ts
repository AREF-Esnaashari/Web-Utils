/** Pure planning for the video edit tools: output size, crop, rotation, timing and text placement. */

export type VideoParams = Record<string, string | number | boolean>;

export interface FramePlan {
    /** Output size (even numbers, as encoders require). */
    width: number;
    height: number;
    /** Source rectangle to sample. */
    sx: number;
    sy: number;
    sw: number;
    sh: number;
    /** Quarter turns clockwise. */
    turns: 0 | 1 | 2 | 3;
    flipX: boolean;
    flipY: boolean;
}

export interface TimePlan {
    start: number;
    end: number;
    rate: number;
    loops: number;
    /** Length of the output in seconds. */
    duration: number;
}

const num = (p: VideoParams, k: string, d: number) => {
    const v = Number(p[k]);
    return p[k] !== undefined && p[k] !== "" && Number.isFinite(v) ? v : d;
};
const bool = (p: VideoParams, k: string) => p[k] === true || p[k] === "true";
const even = (v: number) => Math.max(2, Math.round(v / 2) * 2);

export function planFrame(srcW: number, srcH: number, p: VideoParams): FramePlan {
    if (!(srcW > 0 && srcH > 0)) throw new Error("The video has no picture.");
    let sx = 0, sy = 0, sw = srcW, sh = srcH;
    const ratio = String(p.ratio ?? "original");
    if (ratio !== "original") {
        const [a, b] = ratio.split(":").map(Number);
        if (!(a > 0 && b > 0)) throw new Error("Choose an aspect ratio such as 16:9.");
        const target = a / b;
        if (sw / sh > target) sw = sh * target;
        else sh = sw / target;
        const pos = String(p.position ?? "center");
        const f = pos === "start" ? 0 : pos === "end" ? 1 : 0.5;
        sx = (srcW - sw) * f;
        sy = (srcH - sh) * f;
    } else if (p.cropLeft !== undefined || p.cropTop !== undefined || p.cropRight !== undefined || p.cropBottom !== undefined) {
        const l = num(p, "cropLeft", 0) / 100, t = num(p, "cropTop", 0) / 100, r = num(p, "cropRight", 0) / 100, b = num(p, "cropBottom", 0) / 100;
        if (l + r >= 0.98 || t + b >= 0.98) throw new Error("The crop removes the whole picture.");
        sx = srcW * l;
        sy = srcH * t;
        sw = srcW * (1 - l - r);
        sh = srcH * (1 - t - b);
    }
    const turns = ((((Math.round(num(p, "rotate", 0) / 90) % 4) + 4) % 4) as 0 | 1 | 2 | 3);
    let w = turns % 2 ? sh : sw, h = turns % 2 ? sw : sh;
    const mode = String(p.size ?? "original");
    const maxSide = mode === "original" ? Infinity : Number(mode) || num(p, "maxSide", Infinity);
    const exactW = num(p, "width", 0), exactH = num(p, "height", 0);
    if (exactW > 0 || exactH > 0) {
        const k = exactW > 0 ? exactW / w : exactH / h;
        [w, h] = [exactW > 0 ? exactW : w * k, exactH > 0 ? exactH : h * k];
    } else if (Number.isFinite(maxSide) && Math.max(w, h) > maxSide) {
        const k = maxSide / Math.max(w, h);
        [w, h] = [w * k, h * k];
    }
    if (w * h > 3840 * 2160 * 1.05) throw new Error("The output would be larger than 4K; choose a smaller size.");
    return { width: even(w), height: even(h), sx, sy, sw, sh, turns, flipX: bool(p, "flipX"), flipY: bool(p, "flipY") };
}

export function planTime(duration: number, p: VideoParams): TimePlan {
    if (!(duration > 0) || !Number.isFinite(duration)) throw new Error("This video has no usable duration.");
    const start = Math.max(0, Math.min(duration, num(p, "start", 0)));
    const endIn = num(p, "end", 0);
    const end = endIn > 0 ? Math.min(duration, endIn) : duration;
    if (end - start < 0.1) throw new Error("The end time must be after the start time.");
    const rate = Math.max(0.25, Math.min(4, num(p, "speed", 100) / 100));
    const loops = Math.max(1, Math.min(20, Math.round(num(p, "loops", 1))));
    return { start, end, rate, loops, duration: ((end - start) / rate) * loops };
}

/** Parse "1:23.5", "83.5" or "01:02:03" into seconds. */
export function parseTimecode(value: string | number | undefined): number {
    if (value === undefined || value === "") return 0;
    if (typeof value === "number") return value;
    const parts = value.trim().split(":").map(Number);
    if (parts.some((x) => !Number.isFinite(x) || x < 0)) throw new Error(`"${value}" is not a time. Use seconds or m:ss.`);
    return parts.reduce((s, x) => s * 60 + x, 0);
}

export interface TextPlacement {
    x: number;
    y: number;
    align: CanvasTextAlign;
    baseline: CanvasTextBaseline;
    fontPx: number;
}

export function placeText(width: number, height: number, p: VideoParams): TextPlacement {
    const pos = String(p.textPosition ?? "bottom");
    const fontPx = Math.max(8, Math.round((num(p, "fontSize", 6) / 100) * height));
    const pad = Math.round(height * 0.05);
    const y = pos === "top" ? pad : pos === "middle" ? height / 2 : height - pad;
    return { x: width / 2, y, align: "center", baseline: pos === "top" ? "top" : pos === "middle" ? "middle" : "bottom", fontPx };
}

/** Gain from a dB value, with an upper limit so boosts stay usable. */
export function volumeGain(p: VideoParams): number {
    return 10 ** (Math.max(-60, Math.min(24, num(p, "volume", 0))) / 20);
}

/** Bitrate for the compress tool: a target file size wins over the quality preset. */
export function targetBitrate(p: VideoParams, plan: { width: number; height: number }, seconds: number): number {
    const mb = num(p, "targetMb", 0);
    if (mb > 0) return Math.max(150_000, Math.round(((mb * 8 * 1024 * 1024) / Math.max(0.5, seconds)) * 0.92 - 128_000));
    const bpp = { high: 0.1, balanced: 0.06, small: 0.03, tiny: 0.015 }[String(p.quality ?? "balanced")] ?? 0.06;
    return Math.round(Math.min(40_000_000, Math.max(250_000, plan.width * plan.height * 30 * bpp)));
}

/** Evenly spaced timestamps inside [0, duration), avoiding the very first and last frames. */
export function sampleTimes(duration: number, count: number): number[] {
    const n = Math.max(1, Math.min(400, Math.round(count)));
    return Array.from({ length: n }, (_, i) => Math.min(duration - 0.05, ((i + 0.5) / n) * duration));
}

export function formatTimecode(t: number): string {
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    return `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${s.toFixed(2).padStart(5, "0")}`;
}
