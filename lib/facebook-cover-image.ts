/**
 * DOM-free specifications, validation, geometry, and helpers for Facebook Cover Image.
 * Runs cleanly in Node (Vitest) as well as in the browser.
 */

export type FacebookCoverPresetId = "profile" | "page-hd" | "group" | "event";
export type FacebookCoverFit = "cover" | "contain" | "contain-blur";
export type FacebookCoverBackgroundType = "solid" | "gradient";
export type FacebookCoverTextAlign = "left" | "center" | "right";
export type FacebookCoverFormat = "png" | "jpeg" | "webp";

export interface FacebookCoverAvatarGuide {
    /** Center X in base preset pixels */
    cx: number;
    /** Center Y in base preset pixels */
    cy: number;
    /** Radius in base preset pixels */
    radius: number;
}

export interface FacebookCoverPreset {
    id: FacebookCoverPresetId;
    label: string;
    width: number;
    height: number;
    mobileSafeWidth: number;
    mobileSafeHeight: number;
    avatarCircle: FacebookCoverAvatarGuide | null;
    description: string;
}

export const FACEBOOK_COVER_PRESETS: Record<FacebookCoverPresetId, FacebookCoverPreset> = {
    profile: {
        id: "profile",
        label: "Profile & Page Cover",
        width: 851,
        height: 315,
        mobileSafeWidth: 640,
        mobileSafeHeight: 315,
        avatarCircle: { cx: 108, cy: 295, radius: 84 },
        description: "Standard Facebook profile and page cover (851 × 315 px)",
    },
    "page-hd": {
        id: "page-hd",
        label: "Page Cover (HD)",
        width: 1640,
        height: 624,
        mobileSafeWidth: 1280,
        mobileSafeHeight: 624,
        avatarCircle: { cx: 204, cy: 584, radius: 164 },
        description: "High-resolution 2× Facebook page cover (1640 × 624 px)",
    },
    group: {
        id: "group",
        label: "Group Cover",
        width: 1640,
        height: 856,
        mobileSafeWidth: 1640,
        mobileSafeHeight: 624,
        avatarCircle: null,
        description: "Facebook Group header banner (1640 × 856 px)",
    },
    event: {
        id: "event",
        label: "Event Cover",
        width: 1920,
        height: 1005,
        mobileSafeWidth: 1920,
        mobileSafeHeight: 730,
        avatarCircle: null,
        description: "Facebook Event cover banner (1920 × 1005 px)",
    },
};

export interface CoverThemePreset {
    id: string;
    label: string;
    backgroundType: FacebookCoverBackgroundType;
    backgroundColor: string;
    gradientEndColor: string;
    gradientAngle: number;
    textColor: string;
}

export const COVER_THEME_PRESETS: CoverThemePreset[] = [
    {
        id: "facebook-blue",
        label: "Facebook Blue",
        backgroundType: "gradient",
        backgroundColor: "#1877f2",
        gradientEndColor: "#0d47a1",
        gradientAngle: 135,
        textColor: "#ffffff",
    },
    {
        id: "midnight-slate",
        label: "Midnight Slate",
        backgroundType: "gradient",
        backgroundColor: "#0f172a",
        gradientEndColor: "#1e293b",
        gradientAngle: 135,
        textColor: "#f8fafc",
    },
    {
        id: "ocean-teal",
        label: "Ocean Teal",
        backgroundType: "gradient",
        backgroundColor: "#0284c7",
        gradientEndColor: "#0f766e",
        gradientAngle: 120,
        textColor: "#ffffff",
    },
    {
        id: "warm-sunset",
        label: "Warm Sunset",
        backgroundType: "gradient",
        backgroundColor: "#ea580c",
        gradientEndColor: "#be185d",
        gradientAngle: 135,
        textColor: "#ffffff",
    },
    {
        id: "clean-light",
        label: "Clean Light",
        backgroundType: "gradient",
        backgroundColor: "#f8fafc",
        gradientEndColor: "#e2e8f0",
        gradientAngle: 180,
        textColor: "#0f172a",
    },
];

export interface FacebookCoverOptions {
    preset: FacebookCoverPresetId;
    scale: 1 | 2;
    fit: FacebookCoverFit;
    zoom: number;
    offsetX: number;
    offsetY: number;
    backgroundType: FacebookCoverBackgroundType;
    backgroundColor: string;
    gradientEndColor: string;
    gradientAngle: number;
    overlayColor: string;
    overlayOpacity: number;
    title: string;
    subtitle: string;
    textAlign: FacebookCoverTextAlign;
    textColor: string;
    titleSize: number;
    format: FacebookCoverFormat;
    quality: number;
}

export const DEFAULT_FACEBOOK_COVER_OPTIONS: FacebookCoverOptions = {
    preset: "profile",
    scale: 1,
    fit: "cover",
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    backgroundType: "gradient",
    backgroundColor: "#1877f2",
    gradientEndColor: "#0d47a1",
    gradientAngle: 135,
    overlayColor: "#000000",
    overlayOpacity: 0.2,
    title: "",
    subtitle: "",
    textAlign: "center",
    textColor: "#ffffff",
    titleSize: 44,
    format: "png",
    quality: 0.92,
};

export interface CoverDimensions {
    preset: FacebookCoverPreset;
    width: number;
    height: number;
    scale: 1 | 2;
}

export interface CoverDrawRect {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface CoverLayout {
    foreground: CoverDrawRect;
    backdrop: CoverDrawRect | null;
}

export interface CoverSafeZone {
    mobileRect: CoverDrawRect;
    avatarCircle: FacebookCoverAvatarGuide | null;
}

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|bmp|svg|avif)$/i;

export const MAX_TITLE_LENGTH = 120;
export const MAX_SUBTITLE_LENGTH = 200;

export function isValidHexColor(value: string): boolean {
    return HEX_COLOR_RE.test(value.trim());
}

export function normalizeHexColor(value: string, fieldName: string): string {
    const trimmed = value.trim();
    if (!HEX_COLOR_RE.test(trimmed)) {
        throw new Error(`${fieldName} must be a 6-digit hex color like #1877f2.`);
    }
    return trimmed.toLowerCase();
}

function assertFiniteInRange(value: number, min: number, max: number, label: string): number {
    if (!Number.isFinite(value) || value < min || value > max) {
        throw new Error(`${label} must be between ${min} and ${max}.`);
    }
    return value;
}

export function validateFacebookCoverOptions(
    partial: Partial<FacebookCoverOptions> = {},
): FacebookCoverOptions {
    const merged: FacebookCoverOptions = {
        ...DEFAULT_FACEBOOK_COVER_OPTIONS,
        ...partial,
    };

    if (!(merged.preset in FACEBOOK_COVER_PRESETS)) {
        throw new Error(
            `Unknown cover preset "${String(merged.preset)}". Choose profile, page-hd, group or event.`,
        );
    }
    if (merged.scale !== 1 && merged.scale !== 2) {
        throw new Error("Scale must be 1 or 2.");
    }
    if (merged.fit !== "cover" && merged.fit !== "contain" && merged.fit !== "contain-blur") {
        throw new Error('Fit mode must be "cover", "contain" or "contain-blur".');
    }
    if (merged.backgroundType !== "solid" && merged.backgroundType !== "gradient") {
        throw new Error('Background type must be "solid" or "gradient".');
    }
    if (merged.textAlign !== "left" && merged.textAlign !== "center" && merged.textAlign !== "right") {
        throw new Error('Text alignment must be "left", "center" or "right".');
    }
    if (merged.format !== "png" && merged.format !== "jpeg" && merged.format !== "webp") {
        throw new Error('Output format must be "png", "jpeg" or "webp".');
    }

    const title = typeof merged.title === "string" ? merged.title : "";
    const subtitle = typeof merged.subtitle === "string" ? merged.subtitle : "";
    if (title.length > MAX_TITLE_LENGTH) {
        throw new Error(`Headline must be ${MAX_TITLE_LENGTH} characters or fewer.`);
    }
    if (subtitle.length > MAX_SUBTITLE_LENGTH) {
        throw new Error(`Subtitle must be ${MAX_SUBTITLE_LENGTH} characters or fewer.`);
    }

    return {
        ...merged,
        zoom: assertFiniteInRange(merged.zoom, 1, 4, "Zoom"),
        offsetX: assertFiniteInRange(merged.offsetX, -100, 100, "Horizontal position"),
        offsetY: assertFiniteInRange(merged.offsetY, -100, 100, "Vertical position"),
        gradientAngle: assertFiniteInRange(merged.gradientAngle, 0, 360, "Gradient angle"),
        overlayOpacity: assertFiniteInRange(merged.overlayOpacity, 0, 0.85, "Overlay opacity"),
        titleSize: assertFiniteInRange(merged.titleSize, 16, 120, "Headline size"),
        quality: assertFiniteInRange(merged.quality, 0.1, 1, "Export quality"),
        backgroundColor: normalizeHexColor(merged.backgroundColor, "Background color"),
        gradientEndColor: normalizeHexColor(merged.gradientEndColor, "Gradient end color"),
        overlayColor: normalizeHexColor(merged.overlayColor, "Overlay color"),
        textColor: normalizeHexColor(merged.textColor, "Text color"),
        title,
        subtitle,
    };
}

export function resolveCoverDimensions(
    presetId: FacebookCoverPresetId = "profile",
    scale: 1 | 2 = 1,
): CoverDimensions {
    const preset = FACEBOOK_COVER_PRESETS[presetId];
    if (!preset) {
        throw new Error(`Unknown cover preset "${String(presetId)}".`);
    }
    if (scale !== 1 && scale !== 2) {
        throw new Error("Scale must be 1 or 2.");
    }
    return {
        preset,
        width: preset.width * scale,
        height: preset.height * scale,
        scale,
    };
}

export function computeCoverLayout(
    srcWidth: number,
    srcHeight: number,
    dstWidth: number,
    dstHeight: number,
    options: Pick<FacebookCoverOptions, "fit" | "zoom" | "offsetX" | "offsetY">,
): CoverLayout {
    if (!Number.isFinite(srcWidth) || !Number.isFinite(srcHeight) || srcWidth <= 0 || srcHeight <= 0) {
        throw new Error("Could not read this image. Dimensions must be positive.");
    }
    if (!Number.isFinite(dstWidth) || !Number.isFinite(dstHeight) || dstWidth <= 0 || dstHeight <= 0) {
        throw new Error("Target cover dimensions must be positive.");
    }
    const zoom = assertFiniteInRange(options.zoom, 1, 4, "Zoom");
    const offsetX = assertFiniteInRange(options.offsetX, -100, 100, "Horizontal position");
    const offsetY = assertFiniteInRange(options.offsetY, -100, 100, "Vertical position");

    const coverScale = Math.max(dstWidth / srcWidth, dstHeight / srcHeight);
    const containScale = Math.min(dstWidth / srcWidth, dstHeight / srcHeight);
    const baseScale = options.fit === "cover" ? coverScale : containScale;
    const scale = baseScale * zoom;

    const drawWidth = srcWidth * scale;
    const drawHeight = srcHeight * scale;
    const slackX = (dstWidth - drawWidth) / 2;
    const slackY = (dstHeight - drawHeight) / 2;

    const foreground: CoverDrawRect = {
        x: slackX + (offsetX / 100) * slackX,
        y: slackY + (offsetY / 100) * slackY,
        width: drawWidth,
        height: drawHeight,
    };

    let backdrop: CoverDrawRect | null = null;
    if (options.fit === "contain-blur") {
        const bgWidth = srcWidth * coverScale * 1.08;
        const bgHeight = srcHeight * coverScale * 1.08;
        backdrop = {
            x: (dstWidth - bgWidth) / 2,
            y: (dstHeight - bgHeight) / 2,
            width: bgWidth,
            height: bgHeight,
        };
    }

    return { foreground, backdrop };
}

export function computeSafeZone(presetId: FacebookCoverPresetId, scale: 1 | 2 = 1): CoverSafeZone {
    const { preset, width, height } = resolveCoverDimensions(presetId, scale);
    const safeWidth = preset.mobileSafeWidth * scale;
    const safeHeight = preset.mobileSafeHeight * scale;
    return {
        mobileRect: {
            x: (width - safeWidth) / 2,
            y: (height - safeHeight) / 2,
            width: safeWidth,
            height: safeHeight,
        },
        avatarCircle: preset.avatarCircle
            ? {
                  cx: preset.avatarCircle.cx * scale,
                  cy: preset.avatarCircle.cy * scale,
                  radius: preset.avatarCircle.radius * scale,
              }
            : null,
    };
}

/**
 * Computes linear gradient start/end coordinates matching CSS `linear-gradient(angleDeg, ...)`,
 * where 0deg points upward, 90deg points right, and 135deg points bottom-right.
 */
export function computeGradientLine(
    width: number,
    height: number,
    angleDeg: number,
): { x0: number; y0: number; x1: number; y1: number } {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const halfLen = (Math.abs(width * dx) + Math.abs(height * dy)) / 2;
    const cx = width / 2;
    const cy = height / 2;
    return {
        x0: cx - dx * halfLen,
        y0: cy - dy * halfLen,
        x1: cx + dx * halfLen,
        y1: cy + dy * halfLen,
    };
}

export function validateFacebookCoverImageFile(file: File | null | undefined): File {
    if (!file) {
        throw new Error("Add an image first.");
    }
    if (file.size <= 0) {
        throw new Error("The selected image file is empty. Choose a valid PNG, JPEG or WebP file.");
    }
    const isImageMime = file.type.startsWith("image/");
    const isImageExt = IMAGE_EXT_RE.test(file.name);
    if (!isImageMime && !isImageExt) {
        throw new Error(`Unsupported file "${file.name}". Choose a PNG, JPEG, WebP or GIF image.`);
    }
    return file;
}

export function mimeForCoverFormat(format: FacebookCoverFormat): string {
    if (format === "jpeg") return "image/jpeg";
    if (format === "webp") return "image/webp";
    return "image/png";
}

export function buildCoverFilename(
    baseName: string,
    presetId: FacebookCoverPresetId,
    width: number,
    height: number,
    format: FacebookCoverFormat,
): string {
    const cleanBase = baseName
        .replace(/\.[^./\\]+$/, "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "");
    const prefix = cleanBase || "facebook-cover";
    const ext = format === "jpeg" ? "jpg" : format;
    return `${prefix}-${presetId}-${width}x${height}.${ext}`;
}

export function wrapCoverTextLines(text: string, maxCharsPerLine: number): string[] {
    const trimmed = text.trim();
    if (!trimmed) return [];
    const limit = Math.max(6, Math.floor(maxCharsPerLine));
    const lines: string[] = [];
    for (const paragraph of trimmed.split(/\r?\n/)) {
        const words = paragraph.trim().split(/\s+/).filter(Boolean);
        if (words.length === 0) continue;
        let current = "";
        for (const word of words) {
            if (!current) {
                current = word;
            } else if (current.length + 1 + word.length <= limit) {
                current += ` ${word}`;
            } else {
                lines.push(current);
                current = word;
            }
        }
        if (current) lines.push(current);
    }
    return lines;
}

function parseNumberField(raw: string | undefined, fallback: number): number {
    if (raw === undefined || raw.trim() === "") return fallback;
    return Number(raw);
}

export function parseFacebookCoverOptionsFromFields(
    fields: Record<string, string>,
    text = "",
): FacebookCoverOptions {
    const preset = (fields.preset?.trim().toLowerCase() || DEFAULT_FACEBOOK_COVER_OPTIONS.preset) as FacebookCoverPresetId;
    const scaleRaw = parseNumberField(fields.scale, DEFAULT_FACEBOOK_COVER_OPTIONS.scale);
    const scale = (scaleRaw === 2 ? 2 : scaleRaw === 1 ? 1 : scaleRaw) as 1 | 2;
    const fit = (fields.fit?.trim().toLowerCase() || DEFAULT_FACEBOOK_COVER_OPTIONS.fit) as FacebookCoverFit;
    const backgroundType = (fields.backgroundType?.trim().toLowerCase() ||
        DEFAULT_FACEBOOK_COVER_OPTIONS.backgroundType) as FacebookCoverBackgroundType;
    const textAlign = (fields.textAlign?.trim().toLowerCase() ||
        DEFAULT_FACEBOOK_COVER_OPTIONS.textAlign) as FacebookCoverTextAlign;
    const format = (fields.format?.trim().toLowerCase() ||
        DEFAULT_FACEBOOK_COVER_OPTIONS.format) as FacebookCoverFormat;

    return validateFacebookCoverOptions({
        preset,
        scale,
        fit,
        zoom: parseNumberField(fields.zoom, DEFAULT_FACEBOOK_COVER_OPTIONS.zoom),
        offsetX: parseNumberField(fields.offsetX, DEFAULT_FACEBOOK_COVER_OPTIONS.offsetX),
        offsetY: parseNumberField(fields.offsetY, DEFAULT_FACEBOOK_COVER_OPTIONS.offsetY),
        backgroundType,
        backgroundColor: fields.backgroundColor || DEFAULT_FACEBOOK_COVER_OPTIONS.backgroundColor,
        gradientEndColor: fields.gradientEndColor || DEFAULT_FACEBOOK_COVER_OPTIONS.gradientEndColor,
        gradientAngle: parseNumberField(fields.gradientAngle, DEFAULT_FACEBOOK_COVER_OPTIONS.gradientAngle),
        overlayColor: fields.overlayColor || DEFAULT_FACEBOOK_COVER_OPTIONS.overlayColor,
        overlayOpacity: parseNumberField(fields.overlayOpacity, DEFAULT_FACEBOOK_COVER_OPTIONS.overlayOpacity),
        title: fields.title ?? text ?? "",
        subtitle: fields.subtitle ?? "",
        textAlign,
        textColor: fields.textColor || DEFAULT_FACEBOOK_COVER_OPTIONS.textColor,
        titleSize: parseNumberField(fields.titleSize, DEFAULT_FACEBOOK_COVER_OPTIONS.titleSize),
        format,
        quality: parseNumberField(fields.quality, DEFAULT_FACEBOOK_COVER_OPTIONS.quality),
    });
}
