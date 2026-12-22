import { computeGs1CheckDigit } from "@/lib/barcode";

export const SCAN_BARCODE_FORMATS = [
    "ean_13",
    "ean_8",
    "upc_a",
    "upc_e",
    "code_128",
    "code_39",
    "itf",
    "codabar",
] as const;

export type ScanBarcodeFormatId = (typeof SCAN_BARCODE_FORMATS)[number];

export interface ScanBarcodeFormatInfo {
    id: ScanBarcodeFormatId;
    label: string;
    categoryLabel: string;
    description: string;
    zxingName:
        | "EAN_13"
        | "EAN_8"
        | "UPC_A"
        | "UPC_E"
        | "CODE_128"
        | "CODE_39"
        | "ITF"
        | "CODABAR";
    hasCheckDigitValidation: boolean;
}

export const BARCODE_FORMAT_INFO: Record<ScanBarcodeFormatId, ScanBarcodeFormatInfo> = {
    ean_13: {
        id: "ean_13",
        label: "EAN-13",
        categoryLabel: "Retail GTIN-13",
        description: "13-digit international retail article number with GS1 Mod-10 check digit.",
        zxingName: "EAN_13",
        hasCheckDigitValidation: true,
    },
    ean_8: {
        id: "ean_8",
        label: "EAN-8",
        categoryLabel: "Retail GTIN-8",
        description: "Compact 8-digit retail code with GS1 Mod-10 check digit.",
        zxingName: "EAN_8",
        hasCheckDigitValidation: true,
    },
    upc_a: {
        id: "upc_a",
        label: "UPC-A",
        categoryLabel: "Retail North America",
        description: "12-digit Universal Product Code with GS1 Mod-10 check digit.",
        zxingName: "UPC_A",
        hasCheckDigitValidation: true,
    },
    upc_e: {
        id: "upc_e",
        label: "UPC-E",
        categoryLabel: "Retail Zero-Suppressed",
        description: "Compressed 8-digit UPC code validated by expanding back to UPC-A.",
        zxingName: "UPC_E",
        hasCheckDigitValidation: true,
    },
    code_128: {
        id: "code_128",
        label: "Code 128",
        categoryLabel: "Logistics / ASCII",
        description: "High-density alphanumeric barcode encoding full ASCII text.",
        zxingName: "CODE_128",
        hasCheckDigitValidation: false,
    },
    code_39: {
        id: "code_39",
        label: "Code 39",
        categoryLabel: "Industrial / Assets",
        description: "Uppercase alphanumeric asset and inventory barcode.",
        zxingName: "CODE_39",
        hasCheckDigitValidation: false,
    },
    itf: {
        id: "itf",
        label: "ITF",
        categoryLabel: "Cartons / Interleaved 2 of 5",
        description: "Even-length numeric barcode (GTIN-14 validated for 14-digit carton codes).",
        zxingName: "ITF",
        hasCheckDigitValidation: true,
    },
    codabar: {
        id: "codabar",
        label: "Codabar",
        categoryLabel: "Libraries / Healthcare",
        description: "Self-checking numeric barcode used on blood bags, libraries, and parcels.",
        zxingName: "CODABAR",
        hasCheckDigitValidation: false,
    },
};

export const MAX_SCAN_IMAGE_BYTES = 20 * 1024 * 1024;
export const ACCEPTED_IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
const ACCEPTED_IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;

export interface CheckDigitValidationResult {
    applicable: boolean;
    valid: boolean | null;
    expectedDigit: string | null;
    actualDigit: string | null;
    summary: string;
}

export interface BarcodeDecodeHit {
    rawValue: string;
    format: ScanBarcodeFormatId;
    formatLabel: string;
    engine: "barcode-detector" | "zxing";
    checkDigit: CheckDigitValidationResult;
}

export interface ImageValidationResult {
    valid: boolean;
    error?: string;
}

export interface NativeBarcodeSupport {
    available: boolean;
    supportedFormats: ScanBarcodeFormatId[];
    supportsAllRequested: boolean;
}

export interface BarcodeDetectorDetection {
    rawValue?: string;
    format?: string;
}

export interface BarcodeDetectorLike {
    detect(image: ImageBitmapSource): Promise<BarcodeDetectorDetection[]>;
}

export interface BarcodeDetectorConstructorLike {
    new (options?: { formats?: string[] }): BarcodeDetectorLike;
    getSupportedFormats?: () => Promise<string[]>;
}

export function validateScanImageFile(file: {
    name?: string;
    type?: string;
    size: number;
}): ImageValidationResult {
    if (!Number.isFinite(file.size) || file.size <= 0) {
        return {
            valid: false,
            error: "The selected image file is empty. Choose a valid PNG, JPEG, or WebP barcode image.",
        };
    }

    if (file.size > MAX_SCAN_IMAGE_BYTES) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        return {
            valid: false,
            error: `Image is too large (${sizeMb} MB). Keep barcode images under 20 MB.`,
        };
    }

    const mime = (file.type ?? "").trim().toLowerCase();
    const name = (file.name ?? "").trim().toLowerCase();

    const hasAllowedMime = (ACCEPTED_IMAGE_MIME_TYPES as readonly string[]).includes(mime);
    const hasAllowedExtension = ACCEPTED_IMAGE_EXTENSIONS.some((ext) => name.endsWith(ext));

    if (mime && !hasAllowedMime) {
        return {
            valid: false,
            error: `Unsupported image format "${file.type}". Upload or paste a PNG, JPEG, or WebP image.`,
        };
    }

    if (!mime && !hasAllowedExtension) {
        return {
            valid: false,
            error: "Unsupported file type. Upload or paste a PNG, JPEG, or WebP image.",
        };
    }

    return { valid: true };
}

export function normalizeBarcodeFormat(rawFormat: string | number | null | undefined): ScanBarcodeFormatId | null {
    if (rawFormat === null || rawFormat === undefined) return null;
    const key = String(rawFormat)
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, "_");

    switch (key) {
        case "ean_13":
        case "ean13":
            return "ean_13";
        case "ean_8":
        case "ean8":
            return "ean_8";
        case "upc_a":
        case "upca":
            return "upc_a";
        case "upc_e":
        case "upce":
            return "upc_e";
        case "code_128":
        case "code128":
            return "code_128";
        case "code_39":
        case "code39":
            return "code_39";
        case "itf":
        case "itf_14":
        case "itf14":
        case "interleaved_2_of_5":
            return "itf";
        case "codabar":
            return "codabar";
        default:
            return null;
    }
}

/**
 * Expands an 8-digit UPC-E string ([NS][d1..d6][check]) into its 11-digit
 * UPC-A data digits before check-digit computation.
 */
export function expandUpcEToUpcAData(upcE8Digits: string): string | null {
    if (!/^[01]\d{7}$/.test(upcE8Digits)) return null;
    const ns = upcE8Digits[0];
    const d1 = upcE8Digits[1];
    const d2 = upcE8Digits[2];
    const d3 = upcE8Digits[3];
    const d4 = upcE8Digits[4];
    const d5 = upcE8Digits[5];
    const d6 = upcE8Digits[6];

    switch (d6) {
        case "0":
        case "1":
        case "2":
            return `${ns}${d1}${d2}${d6}0000${d3}${d4}${d5}`;
        case "3":
            return `${ns}${d1}${d2}${d3}00000${d4}${d5}`;
        case "4":
            return `${ns}${d1}${d2}${d3}${d4}00000${d5}`;
        default:
            return `${ns}${d1}${d2}${d3}${d4}${d5}0000${d6}`;
    }
}

function validateGs1FixedLength(
    value: string,
    totalLen: number,
    label: string,
): CheckDigitValidationResult {
    if (!new RegExp(`^\\d{${totalLen}}$`).test(value)) {
        return {
            applicable: true,
            valid: false,
            expectedDigit: null,
            actualDigit: null,
            summary: `${label} payload should contain ${totalLen} numeric digits.`,
        };
    }
    const data = value.slice(0, totalLen - 1);
    const actualDigit = value[totalLen - 1];
    const expectedDigit = String(computeGs1CheckDigit(data));
    const valid = actualDigit === expectedDigit;
    return {
        applicable: true,
        valid,
        expectedDigit,
        actualDigit,
        summary: valid
            ? `Check digit ${actualDigit} is valid (GS1 Mod-10).`
            : `Check digit mismatch: read "${actualDigit}", expected "${expectedDigit}".`,
    };
}

export function validateDecodedCheckDigit(
    format: ScanBarcodeFormatId,
    rawValue: string,
): CheckDigitValidationResult {
    const trimmed = rawValue.trim();

    switch (format) {
        case "ean_13":
            return validateGs1FixedLength(trimmed, 13, "EAN-13");
        case "ean_8":
            return validateGs1FixedLength(trimmed, 8, "EAN-8");
        case "upc_a":
            return validateGs1FixedLength(trimmed, 12, "UPC-A");
        case "upc_e": {
            const expandedData = expandUpcEToUpcAData(trimmed);
            if (!expandedData) {
                return {
                    applicable: true,
                    valid: false,
                    expectedDigit: null,
                    actualDigit: null,
                    summary: "UPC-E validation requires an 8-digit code starting with 0 or 1.",
                };
            }
            const actualDigit = trimmed[7];
            const expectedDigit = String(computeGs1CheckDigit(expandedData));
            const valid = actualDigit === expectedDigit;
            return {
                applicable: true,
                valid,
                expectedDigit,
                actualDigit,
                summary: valid
                    ? `Check digit ${actualDigit} is valid via UPC-A expansion.`
                    : `Check digit mismatch: read "${actualDigit}", expected "${expectedDigit}".`,
            };
        }
        case "itf":
            if (/^\d{14}$/.test(trimmed)) {
                return validateGs1FixedLength(trimmed, 14, "ITF-14");
            }
            return {
                applicable: false,
                valid: null,
                expectedDigit: null,
                actualDigit: null,
                summary: "Standard variable-length ITF has no mandatory GS1 check digit.",
            };
        case "code_128":
            return {
                applicable: false,
                valid: null,
                expectedDigit: null,
                actualDigit: null,
                summary: "Code 128 internal Mod-103 symbol verified automatically by decoder.",
            };
        case "code_39":
            return {
                applicable: false,
                valid: null,
                expectedDigit: null,
                actualDigit: null,
                summary: "Code 39 check digits are optional and application-specific.",
            };
        case "codabar":
            return {
                applicable: false,
                valid: null,
                expectedDigit: null,
                actualDigit: null,
                summary: "Codabar is self-checking with no standardized global check digit.",
            };
    }
}

export function buildBarcodeHit(
    rawValue: string,
    format: ScanBarcodeFormatId,
    engine: "barcode-detector" | "zxing",
): BarcodeDecodeHit {
    return {
        rawValue,
        format,
        formatLabel: BARCODE_FORMAT_INFO[format].label,
        engine,
        checkDigit: validateDecodedCheckDigit(format, rawValue),
    };
}

/**
 * Converts an RGBA Uint8ClampedArray buffer into single-channel grayscale luminance (0..255),
 * compositing transparent pixels over white so barcodes with transparent backgrounds decode.
 */
export function rgbaToLuminance(rgba: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray {
    if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
        throw new Error("Image dimensions must be positive integers.");
    }
    const pixelCount = width * height;
    if (rgba.length < pixelCount * 4) {
        throw new Error("RGBA buffer is shorter than expected for image dimensions.");
    }

    const luminance = new Uint8ClampedArray(pixelCount);
    for (let p = 0, i = 0; p < pixelCount; p++, i += 4) {
        const r = rgba[i];
        const g = rgba[i + 1];
        const b = rgba[i + 2];
        const a = rgba[i + 3];
        if (a === 255) {
            luminance[p] = (r + (g << 1) + b) >> 2;
        } else if (a === 0) {
            luminance[p] = 255;
        } else {
            const invAlpha = 255 - a;
            const br = (r * a + 255 * invAlpha) / 255;
            const bg = (g * a + 255 * invAlpha) / 255;
            const bb = (b * a + 255 * invAlpha) / 255;
            luminance[p] = (br + bg * 2 + bb) >> 2;
        }
    }
    return luminance;
}

/** Rotates an 8-bit grayscale luminance matrix 90 degrees clockwise so vertical barcodes scan horizontally. */
export function rotateLuminance90(
    luminance: Uint8ClampedArray,
    width: number,
    height: number,
): { data: Uint8ClampedArray; width: number; height: number } {
    const out = new Uint8ClampedArray(width * height);
    for (let y = 0; y < height; y++) {
        const srcRow = y * width;
        const targetCol = height - 1 - y;
        for (let x = 0; x < width; x++) {
            out[x * height + targetCol] = luminance[srcRow + x];
        }
    }
    return { data: out, width: height, height: width };
}

export async function detectNativeBarcodeSupport(
    requestedFormats: readonly ScanBarcodeFormatId[] = SCAN_BARCODE_FORMATS,
): Promise<NativeBarcodeSupport> {
    const ctor = (
        globalThis as unknown as { BarcodeDetector?: BarcodeDetectorConstructorLike }
    ).BarcodeDetector;

    if (typeof ctor !== "function") {
        return {
            available: false,
            supportedFormats: [],
            supportsAllRequested: false,
        };
    }

    if (typeof ctor.getSupportedFormats !== "function") {
        return {
            available: true,
            supportedFormats: [...requestedFormats],
            supportsAllRequested: true,
        };
    }

    try {
        const rawSupported = await ctor.getSupportedFormats();
        const normalizedSet = new Set<ScanBarcodeFormatId>();
        for (const item of rawSupported) {
            const norm = normalizeBarcodeFormat(item);
            if (norm) normalizedSet.add(norm);
        }
        const supportedFormats = requestedFormats.filter((fmt) => normalizedSet.has(fmt));
        return {
            available: true,
            supportedFormats,
            supportsAllRequested: supportedFormats.length === requestedFormats.length && supportedFormats.length > 0,
        };
    } catch {
        return {
            available: false,
            supportedFormats: [],
            supportsAllRequested: false,
        };
    }
}

export interface ZxingSessionDecoder {
    decodeRgba(
        rgba: Uint8ClampedArray,
        width: number,
        height: number,
        options?: { tryRotated?: boolean },
    ): BarcodeDecodeHit | null;
}

export async function createZxingDecoder(
    formats: readonly ScanBarcodeFormatId[] = SCAN_BARCODE_FORMATS,
): Promise<ZxingSessionDecoder> {
    const activeFormats = formats.length > 0 ? formats : SCAN_BARCODE_FORMATS;
    const zxing = await import("@zxing/library");
    const {
        BarcodeFormat,
        BinaryBitmap,
        DecodeHintType,
        HybridBinarizer,
        MultiFormatOneDReader,
        NotFoundException,
        RGBLuminanceSource,
    } = zxing;

    const formatToZxing = new Map<ScanBarcodeFormatId, number>([
        ["ean_13", BarcodeFormat.EAN_13],
        ["ean_8", BarcodeFormat.EAN_8],
        ["upc_a", BarcodeFormat.UPC_A],
        ["upc_e", BarcodeFormat.UPC_E],
        ["code_128", BarcodeFormat.CODE_128],
        ["code_39", BarcodeFormat.CODE_39],
        ["itf", BarcodeFormat.ITF],
        ["codabar", BarcodeFormat.CODABAR],
    ]);

    const zxingToFormat = new Map<number, ScanBarcodeFormatId>();
    const possibleFormats: number[] = [];
    for (const fmt of activeFormats) {
        const enumVal = formatToZxing.get(fmt);
        if (enumVal !== undefined) {
            possibleFormats.push(enumVal);
            zxingToFormat.set(enumVal, fmt);
        }
    }

    const hints = new Map<number, unknown>();
    hints.set(DecodeHintType.POSSIBLE_FORMATS, possibleFormats);
    hints.set(DecodeHintType.TRY_HARDER, true);

    const reader = new MultiFormatOneDReader(hints);

    const tryDecodeMatrix = (luminance: Uint8ClampedArray, w: number, h: number): BarcodeDecodeHit | null => {
        try {
            const source = new RGBLuminanceSource(luminance, w, h);
            const bitmap = new BinaryBitmap(new HybridBinarizer(source));
            const result = reader.decode(bitmap, hints);
            const formatId = zxingToFormat.get(result.getBarcodeFormat());
            if (!formatId) return null;
            return buildBarcodeHit(result.getText(), formatId, "zxing");
        } catch (err) {
            if (err instanceof NotFoundException || (err instanceof Error && err.name === "NotFoundException")) {
                return null;
            }
            return null;
        } finally {
            reader.reset();
        }
    };

    return {
        decodeRgba(rgba, width, height, options = {}) {
            const luminance = rgbaToLuminance(rgba, width, height);
            const direct = tryDecodeMatrix(luminance, width, height);
            if (direct) return direct;

            if (options.tryRotated) {
                const rotated = rotateLuminance90(luminance, width, height);
                return tryDecodeMatrix(rotated.data, rotated.width, rotated.height);
            }
            return null;
        },
    };
}

export async function decodeRgbaWithZxing(
    rgba: Uint8ClampedArray,
    width: number,
    height: number,
    formats: readonly ScanBarcodeFormatId[] = SCAN_BARCODE_FORMATS,
    options: { tryRotated?: boolean } = { tryRotated: true },
): Promise<BarcodeDecodeHit | null> {
    const decoder = await createZxingDecoder(formats);
    return decoder.decodeRgba(rgba, width, height, options);
}
