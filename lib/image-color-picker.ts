/**
 * DOM-free helpers for the Image Color Picker so they run in Node tests
 * (vitest has no canvas / createImageBitmap) as well as in the browser.
 * `data` is RGBA pixel data, e.g. `ImageData.data` from a 2D canvas.
 */

export type PickMode = "pixel" | "center" | "average" | "dominant";

export interface PickOptions {
    x?: number;
    y?: number;
    mode?: PickMode | string;
}

const clampByte = (value: number): number => {
    if (!Number.isFinite(value)) return 0;
    return Math.min(255, Math.max(0, Math.round(value)));
};

const toHex2 = (value: number): string => clampByte(value).toString(16).padStart(2, "0");

/** `#rrggbb` for opaque pixels; appends alpha (`#rrggbbaa`) when alpha < 255. */
export function rgbaToHex(r: number, g: number, b: number, a = 255): string {
    const base = `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
    return clampByte(a) === 255 ? base : `${base}${toHex2(a)}`;
}

function assertUsable(data: ArrayLike<number>, width: number, height: number): void {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
        throw new Error("Could not read this image.");
    }
    if (!data || data.length < width * height * 4) {
        throw new Error("Could not read this image.");
    }
}

/** Hex of the single pixel at (x, y) in an RGBA buffer of the given dimensions. */
export function pixelHex(data: ArrayLike<number>, width: number, height: number, x: number, y: number): string {
    assertUsable(data, width, height);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x >= width || y >= height) {
        throw new Error("Could not read this image.");
    }
    const offset = (Math.floor(y) * width + Math.floor(x)) * 4;
    return rgbaToHex(data[offset], data[offset + 1], data[offset + 2], data[offset + 3] ?? 255);
}

/** Hex of the centre pixel — the default when the UI has not chosen a point yet. */
export function centerPixelHex(data: ArrayLike<number>, width: number, height: number): string {
    assertUsable(data, width, height);
    return pixelHex(data, width, height, Math.floor(width / 2), Math.floor(height / 2));
}

/** Hex of the average colour over every pixel in the buffer. */
export function averageHex(data: ArrayLike<number>, width: number, height: number): string {
    assertUsable(data, width, height);
    const count = width * height;
    let r = 0;
    let g = 0;
    let b = 0;
    let a = 0;
    for (let i = 0; i < count; i += 1) {
        const offset = i * 4;
        r += data[offset];
        g += data[offset + 1];
        b += data[offset + 2];
        a += data[offset + 3] ?? 255;
    }
    return rgbaToHex(r / count, g / count, b / count, a / count);
}

/**
 * Hex of the dominant colour: pixels are bucketed by their top 4 bits per
 * channel, the largest bucket wins, and its members are averaged back out.
 */
export function dominantHex(data: ArrayLike<number>, width: number, height: number): string {
    assertUsable(data, width, height);
    const count = width * height;
    const buckets = new Map<string, { n: number; r: number; g: number; b: number; a: number }>();
    for (let i = 0; i < count; i += 1) {
        const offset = i * 4;
        const key = `${data[offset] >> 4},${data[offset + 1] >> 4},${data[offset + 2] >> 4}`;
        const bucket = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0, a: 0 };
        bucket.n += 1;
        bucket.r += data[offset];
        bucket.g += data[offset + 1];
        bucket.b += data[offset + 2];
        bucket.a += data[offset + 3] ?? 255;
        buckets.set(key, bucket);
    }
    let best: { n: number; r: number; g: number; b: number; a: number } | undefined;
    for (const bucket of buckets.values()) {
        if (!best || bucket.n > best.n) best = bucket;
    }
    if (!best) throw new Error("Could not read this image.");
    return rgbaToHex(best.r / best.n, best.g / best.n, best.b / best.n, best.a / best.n);
}

/**
 * Pick a hex from RGBA data. `mode: "average" | "dominant"` summarises the
 * whole image; otherwise a pixel is returned — at (x, y) when both are
 * given, or the centre pixel when they are not.
 */
export function pickHex(data: ArrayLike<number>, width: number, height: number, options: PickOptions = {}): string {
    assertUsable(data, width, height);
    if (options.mode === "average") return averageHex(data, width, height);
    if (options.mode === "dominant") return dominantHex(data, width, height);
    if (options.x !== undefined && options.y !== undefined) {
        return pixelHex(data, width, height, options.x, options.y);
    }
    return centerPixelHex(data, width, height);
}

/** Parse `x`/`y`/`mode` fields (as passed to runCatalogTool) into pick options. */
export function pickOptionsFromFields(fields: Record<string, string>): PickOptions {
    const options: PickOptions = {};
    const mode = fields.mode?.trim().toLowerCase();
    if (mode === "average" || mode === "dominant") options.mode = mode;
    const xRaw = fields.x ?? fields.a;
    const yRaw = fields.y ?? fields.b;
    if (xRaw !== undefined && xRaw !== "" && yRaw !== undefined && yRaw !== "") {
        const x = Number(xRaw);
        const y = Number(yRaw);
        if (Number.isFinite(x) && Number.isFinite(y)) {
            options.mode = options.mode ?? "pixel";
            options.x = x;
            options.y = y;
        }
    }
    return options;
}
