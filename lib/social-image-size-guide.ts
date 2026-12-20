// Recommended image sizes for the main social platforms, and a check that tells
// whether an image of a given size fits each placement: same aspect ratio
// (within a small tolerance), enough pixels, and the largest centred crop that
// would make it fit.

export type SocialPlatform = "Instagram" | "Facebook" | "X" | "LinkedIn" | "YouTube" | "Pinterest" | "TikTok" | "Threads";

export interface SocialImageSize {
    id: string;
    platform: SocialPlatform;
    placement: string;
    width: number;
    height: number;
    note?: string;
}

export const SOCIAL_PLATFORMS: readonly SocialPlatform[] = [
    "Instagram",
    "Facebook",
    "X",
    "LinkedIn",
    "YouTube",
    "Pinterest",
    "TikTok",
    "Threads",
];

export const SOCIAL_IMAGE_SIZES: readonly SocialImageSize[] = [
    { id: "instagram-square", platform: "Instagram", placement: "Feed post (square)", width: 1080, height: 1080 },
    { id: "instagram-portrait", platform: "Instagram", placement: "Feed post (portrait)", width: 1080, height: 1350, note: "Takes the most space in the feed." },
    { id: "instagram-landscape", platform: "Instagram", placement: "Feed post (landscape)", width: 1080, height: 566 },
    { id: "instagram-story", platform: "Instagram", placement: "Story / Reel", width: 1080, height: 1920, note: "Keep text out of the top and bottom 250 px." },
    { id: "instagram-profile", platform: "Instagram", placement: "Profile picture", width: 320, height: 320, note: "Shown as a circle." },
    { id: "facebook-post", platform: "Facebook", placement: "Feed post", width: 1080, height: 1350 },
    { id: "facebook-link", platform: "Facebook", placement: "Link share image", width: 1200, height: 630 },
    { id: "facebook-cover", platform: "Facebook", placement: "Page cover", width: 851, height: 315, note: "Mobile crops the sides; keep the subject centred." },
    { id: "facebook-story", platform: "Facebook", placement: "Story", width: 1080, height: 1920 },
    { id: "facebook-profile", platform: "Facebook", placement: "Profile picture", width: 320, height: 320, note: "Shown as a circle." },
    { id: "x-post", platform: "X", placement: "Post image", width: 1600, height: 900 },
    { id: "x-header", platform: "X", placement: "Header", width: 1500, height: 500 },
    { id: "x-profile", platform: "X", placement: "Profile picture", width: 400, height: 400, note: "Shown as a circle." },
    { id: "linkedin-post", platform: "LinkedIn", placement: "Feed post", width: 1200, height: 627 },
    { id: "linkedin-square", platform: "LinkedIn", placement: "Feed post (square)", width: 1200, height: 1200 },
    { id: "linkedin-banner", platform: "LinkedIn", placement: "Personal profile banner", width: 1584, height: 396 },
    { id: "linkedin-company-cover", platform: "LinkedIn", placement: "Company page cover", width: 1128, height: 191 },
    { id: "linkedin-profile", platform: "LinkedIn", placement: "Profile picture", width: 400, height: 400 },
    { id: "youtube-thumbnail", platform: "YouTube", placement: "Video thumbnail", width: 1280, height: 720, note: "Under 2 MB." },
    { id: "youtube-banner", platform: "YouTube", placement: "Channel banner", width: 2560, height: 1440, note: "Safe area for text and logos: the centre 1546 × 423." },
    { id: "youtube-profile", platform: "YouTube", placement: "Profile picture", width: 800, height: 800, note: "Shown as a circle." },
    { id: "pinterest-pin", platform: "Pinterest", placement: "Standard pin", width: 1000, height: 1500 },
    { id: "pinterest-square", platform: "Pinterest", placement: "Square pin", width: 1000, height: 1000 },
    { id: "tiktok-video", platform: "TikTok", placement: "Video / photo post", width: 1080, height: 1920 },
    { id: "tiktok-profile", platform: "TikTok", placement: "Profile picture", width: 200, height: 200, note: "Shown as a circle." },
    { id: "threads-post", platform: "Threads", placement: "Post image", width: 1080, height: 1350 },
];

/** Aspect ratios within this relative difference count as the same (e.g. 1200×630 and 1200×627). */
export const RATIO_TOLERANCE = 0.02;

/** Largest side accepted by the size check. */
export const MAX_DIMENSION = 20000;

function gcd(a: number, b: number): number {
    return b === 0 ? a : gcd(b, a % b);
}

/** A simple ratio label such as "16:9" or "1.91:1". */
export function aspectRatioLabel(width: number, height: number): string {
    const d = gcd(width, height);
    const w = width / d;
    const h = height / d;
    if (w <= 32 && h <= 32) return `${w}:${h}`;
    const ratio = width / height;
    return ratio >= 1 ? `${trim(ratio)}:1` : `1:${trim(height / width)}`;
}

function trim(value: number): string {
    return Number(value.toFixed(2)).toString();
}

export type SizeFilter = { platform?: SocialPlatform | "all"; query?: string };

export function filterSizes(filter: SizeFilter = {}): SocialImageSize[] {
    const query = (filter.query ?? "").trim().toLowerCase();
    return SOCIAL_IMAGE_SIZES.filter((size) => {
        if (filter.platform && filter.platform !== "all" && size.platform !== filter.platform) return false;
        if (!query) return true;
        return `${size.platform} ${size.placement} ${size.width}x${size.height}`.toLowerCase().includes(query);
    });
}

export type Dimensions = { width: number; height: number };

/** Parses "1080x1350", "1080 × 1350" or "1080, 1350". */
export function parseDimensions(input: string): { ok: true; value: Dimensions } | { ok: false; error: string } {
    const trimmed = input.trim();
    if (!trimmed) return { ok: false, error: "Enter the image size as width × height, for example 1080x1350." };
    const match = /^(\d+(?:\.\d+)?)\s*(?:[x×X*,]|\s)\s*(\d+(?:\.\d+)?)\s*(?:px)?$/.exec(trimmed);
    if (!match) return { ok: false, error: `"${trimmed}" is not a size. Use width × height in pixels, for example 1080x1350.` };
    return validateDimensions(Number(match[1]), Number(match[2]));
}

export function validateDimensions(width: number, height: number): { ok: true; value: Dimensions } | { ok: false; error: string } {
    if (!Number.isFinite(width) || !Number.isFinite(height)) return { ok: false, error: "Width and height must be numbers." };
    if (!Number.isInteger(width) || !Number.isInteger(height)) return { ok: false, error: "Width and height must be whole pixels." };
    if (width < 1 || height < 1) return { ok: false, error: "Width and height must be at least 1 pixel." };
    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        return { ok: false, error: `Width and height must be at most ${MAX_DIMENSION} pixels.` };
    }
    return { ok: true, value: { width, height } };
}

export type FitStatus = "ready" | "upscale" | "crop";

export interface SizeFit {
    size: SocialImageSize;
    status: FitStatus;
    /** Relative difference between the image's and the placement's aspect ratios. */
    ratioDifference: number;
    /** Largest centred crop of the image with the placement's aspect ratio. */
    crop: Dimensions;
    /** The crop is at least the recommended size, so it only needs resizing down (or nothing). */
    enoughPixels: boolean;
}

/**
 * How an image of the given size fits each placement:
 * - ready: same aspect ratio and at least the recommended pixels
 * - upscale: same aspect ratio but smaller than recommended (it will look soft)
 * - crop: different aspect ratio; crop shows the largest centred crop that fits
 */
export function checkImageFit(dimensions: Dimensions, sizes: readonly SocialImageSize[] = SOCIAL_IMAGE_SIZES): SizeFit[] {
    const { width, height } = dimensions;
    const ratio = width / height;
    return sizes.map((size) => {
        const target = size.width / size.height;
        const ratioDifference = Math.abs(ratio - target) / target;
        const sameRatio = ratioDifference <= RATIO_TOLERANCE;
        const crop = sameRatio
            ? { width, height }
            : ratio > target
              ? { width: Math.max(1, Math.round(height * target)), height }
              : { width, height: Math.max(1, Math.round(width / target)) };
        const enoughPixels = crop.width >= size.width && crop.height >= size.height;
        const status: FitStatus = !sameRatio ? "crop" : enoughPixels ? "ready" : "upscale";
        return { size, status, ratioDifference, crop, enoughPixels };
    });
}

const STATUS_ORDER: Record<FitStatus, number> = { ready: 0, upscale: 1, crop: 2 };

/** Fits sorted best first: ready, then upscale, then crop (smallest ratio change first). */
export function sortFits(fits: SizeFit[]): SizeFit[] {
    return [...fits].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.ratioDifference - b.ratioDifference);
}

function sizeLine(size: SocialImageSize): string {
    return `${size.platform} — ${size.placement}: ${size.width} × ${size.height} px (${aspectRatioLabel(size.width, size.height)})${size.note ? `. ${size.note}` : ""}`;
}

function fitLine(fit: SizeFit): string {
    const { size } = fit;
    const name = `${size.platform} — ${size.placement} (${size.width} × ${size.height})`;
    if (fit.status === "ready") return `${name}: ready, same aspect ratio`;
    if (fit.status === "upscale") return `${name}: same aspect ratio, but smaller than recommended`;
    return `${name}: crop to ${fit.crop.width} × ${fit.crop.height}${fit.enoughPixels ? "" : " (then smaller than recommended)"}`;
}

/**
 * Text version for the catalog runner: with no size, the full guide (optionally
 * for one platform); with a size such as "1080x1350", how it fits each placement.
 */
export function formatSizeGuide(text: string, platform = "all"): string {
    const chosen = SOCIAL_PLATFORMS.find((p) => p.toLowerCase() === platform.trim().toLowerCase());
    if (platform.trim() && platform.trim().toLowerCase() !== "all" && !chosen) {
        throw new Error(`Unknown platform "${platform}". Choose one of: ${SOCIAL_PLATFORMS.join(", ")}.`);
    }
    const sizes = filterSizes({ platform: chosen ?? "all" });
    if (!text.trim()) return sizes.map(sizeLine).join("\n");
    const parsed = parseDimensions(text);
    if (!parsed.ok) throw new Error(parsed.error);
    const { width, height } = parsed.value;
    const header = `Your image: ${width} × ${height} px (${aspectRatioLabel(width, height)})`;
    return [header, ...sortFits(checkImageFit(parsed.value, sizes)).map(fitLine)].join("\n");
}
