/**
 * DOM-free layout helpers for Image Combiner so they run in Node tests
 * (vitest has no canvas) as well as in the browser.
 *
 * Two images are joined side by side (default), stacked top to bottom,
 * or laid on top of each other. Images keep their own size and are
 * centred on the other axis; the empty area stays transparent.
 */

export type CombineMode = "side-by-side" | "stacked" | "overlay";

export const COMBINE_MODES: { value: CombineMode; label: string }[] = [
    { value: "side-by-side", label: "Side by side" },
    { value: "stacked", label: "Stacked (top to bottom)" },
    { value: "overlay", label: "Overlay" },
];

export interface CombineImageSize {
    width: number;
    height: number;
}

export interface CombineOptions {
    mode: CombineMode;
    /** Space in px between the two images (side by side / stacked). */
    gap: number;
    /** Opacity of the second image, 0–100 (overlay only). */
    opacity: number;
}

export interface CombinePlacement {
    x: number;
    y: number;
    width: number;
    height: number;
    /** 0–1 */
    alpha: number;
}

export interface CombineLayout {
    width: number;
    height: number;
    placements: [CombinePlacement, CombinePlacement];
}

export const DEFAULT_COMBINE_OPTIONS: CombineOptions = { mode: "side-by-side", gap: 0, opacity: 50 };
export const MAX_COMBINE_GAP = 1000;
/** Largest side most browsers can draw on a canvas. */
export const MAX_COMBINE_SIDE = 16384;
export const MAX_COMBINE_PIXELS = 268_435_456;

function wholeNumber(raw: string | undefined, label: string, min: number, max: number, fallback: number): number {
    const text = (raw ?? "").trim();
    if (!text) return fallback;
    const value = Number(text);
    if (!Number.isInteger(value) || value < min || value > max) {
        throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
    }
    return value;
}

/** Reads and validates options from tool fields (mode, gap, opacity). */
export function combineOptionsFromFields(fields: Record<string, string | undefined>): CombineOptions {
    const rawMode = (fields.mode ?? "").trim().toLowerCase();
    const mode = (rawMode || DEFAULT_COMBINE_OPTIONS.mode) as CombineMode;
    if (!COMBINE_MODES.some((option) => option.value === mode)) {
        throw new Error("Mode must be side-by-side, stacked or overlay.");
    }
    return {
        mode,
        gap: wholeNumber(fields.gap, "Gap", 0, MAX_COMBINE_GAP, DEFAULT_COMBINE_OPTIONS.gap),
        opacity: wholeNumber(fields.opacity, "Overlay opacity", 0, 100, DEFAULT_COMBINE_OPTIONS.opacity),
    };
}

function assertSize(size: CombineImageSize, label: string): void {
    if (!Number.isFinite(size.width) || !Number.isFinite(size.height) || size.width < 1 || size.height < 1) {
        throw new Error(`Could not read the ${label} image. Try a PNG, JPEG or WebP file.`);
    }
}

/** Positions for drawing `first` then `second` on one canvas. */
export function planCombine(first: CombineImageSize, second: CombineImageSize, options: CombineOptions = DEFAULT_COMBINE_OPTIONS): CombineLayout {
    assertSize(first, "first");
    assertSize(second, "second");
    const { mode, gap, opacity } = options;
    let width: number;
    let height: number;
    let a: CombinePlacement;
    let b: CombinePlacement;

    if (mode === "overlay") {
        width = Math.max(first.width, second.width);
        height = Math.max(first.height, second.height);
        a = { x: Math.floor((width - first.width) / 2), y: Math.floor((height - first.height) / 2), width: first.width, height: first.height, alpha: 1 };
        b = { x: Math.floor((width - second.width) / 2), y: Math.floor((height - second.height) / 2), width: second.width, height: second.height, alpha: opacity / 100 };
    } else if (mode === "stacked") {
        width = Math.max(first.width, second.width);
        height = first.height + gap + second.height;
        a = { x: Math.floor((width - first.width) / 2), y: 0, width: first.width, height: first.height, alpha: 1 };
        b = { x: Math.floor((width - second.width) / 2), y: first.height + gap, width: second.width, height: second.height, alpha: 1 };
    } else {
        width = first.width + gap + second.width;
        height = Math.max(first.height, second.height);
        a = { x: 0, y: Math.floor((height - first.height) / 2), width: first.width, height: first.height, alpha: 1 };
        b = { x: first.width + gap, y: Math.floor((height - second.height) / 2), width: second.width, height: second.height, alpha: 1 };
    }

    if (width > MAX_COMBINE_SIDE || height > MAX_COMBINE_SIDE || width * height > MAX_COMBINE_PIXELS) {
        throw new Error(`The combined image would be ${width}×${height} px, which is too large to draw. Use smaller images.`);
    }
    return { width, height, placements: [a, b] };
}

/** "photo.jpg" + "edit.png" -> "photo-edit-combined.png" */
export function combinedFileName(first: string, second: string): string {
    const base = (name: string, fallback: string) => name.replace(/\.[^./\\]+$/, "").trim() || fallback;
    return `${base(first, "image-1")}-${base(second, "image-2")}-combined.png`;
}
