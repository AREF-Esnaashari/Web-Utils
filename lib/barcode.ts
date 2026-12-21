export const BARCODE_FORMATS = [
    "code128",
    "ean13",
    "ean8",
    "upca",
    "code39",
    "itf14",
] as const;

export type BarcodeFormat = (typeof BARCODE_FORMATS)[number];

export interface BarcodeFormatMeta {
    id: BarcodeFormat;
    label: string;
    shortLabel: string;
    description: string;
    sample: string;
    placeholder: string;
    supportsChecksumToggle?: boolean;
}

export const BARCODE_FORMAT_META: Record<BarcodeFormat, BarcodeFormatMeta> = {
    code128: {
        id: "code128",
        label: "Code 128 (Auto B/C)",
        shortLabel: "Code 128",
        description: "High-density alphanumeric barcode supporting all printable ASCII characters (32–126) with automatic Code C digit pairing.",
        sample: "WU-2026-847290",
        placeholder: "e.g. SKU-2026-0042 or any ASCII text",
    },
    ean13: {
        id: "ean13",
        label: "EAN-13 (GTIN-13 Retail)",
        shortLabel: "EAN-13",
        description: "12 or 13 digits. A 12-digit input receives its GS1 Mod-10 check digit automatically; 13 digits validate the check digit.",
        sample: "4006381333931",
        placeholder: "12 or 13 digits (e.g. 4006381333931)",
    },
    ean8: {
        id: "ean8",
        label: "EAN-8 (Compact Retail)",
        shortLabel: "EAN-8",
        description: "7 or 8 digits for small retail packaging. Automatically computes or verifies the GS1 check digit.",
        sample: "73513537",
        placeholder: "7 or 8 digits (e.g. 73513537)",
    },
    upca: {
        id: "upca",
        label: "UPC-A (North America)",
        shortLabel: "UPC-A",
        description: "11 or 12 digits used on North American point-of-sale products with GS1 check digit validation.",
        sample: "036000291452",
        placeholder: "11 or 12 digits (e.g. 036000291452)",
    },
    code39: {
        id: "code39",
        label: "Code 39 (Industrial / Assets)",
        shortLabel: "Code 39",
        description: "Uppercase A–Z, digits 0–9, and - . space $ / + %. Optional Mod-43 check digit.",
        sample: "ASSET-4092",
        placeholder: "e.g. ASSET-4092",
        supportsChecksumToggle: true,
    },
    itf14: {
        id: "itf14",
        label: "ITF-14 (Shipping Carton)",
        shortLabel: "ITF-14",
        description: "13 or 14 digits interleaved 2-of-5 barcode for cartons and pallets with GTIN-14 check digit validation.",
        sample: "10012345678902",
        placeholder: "13 or 14 digits (e.g. 10012345678902)",
    },
};

export const MIN_MODULE_WIDTH = 1;
export const MAX_MODULE_WIDTH = 6;
export const DEFAULT_MODULE_WIDTH = 2;

export const MIN_BAR_HEIGHT = 30;
export const MAX_BAR_HEIGHT = 240;
export const DEFAULT_BAR_HEIGHT = 90;

export const MIN_QUIET_ZONE = 0;
export const MAX_QUIET_ZONE = 20;
export const DEFAULT_QUIET_ZONE = 10;

export const MIN_FONT_SIZE = 10;
export const MAX_FONT_SIZE = 28;
export const DEFAULT_FONT_SIZE = 15;

export const DEFAULT_FOREGROUND = "#000000";
export const DEFAULT_BACKGROUND = "#ffffff";

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

/**
 * ISO/IEC 15417 Code 128 patterns (indices 0..106).
 * Entries 0..105 have 6 alternating bar/space widths summing to 11; 106 (Stop) has 7 widths summing to 13.
 */
export const CODE128_PATTERNS: readonly string[] = [
    "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312",
    "132212", "221213", "221312", "231212", "112232", "122132", "122231", "113222",
    "123122", "123221", "223211", "221132", "221231", "213212", "223112", "312131",
    "311222", "321122", "321221", "312212", "322112", "322211", "212123", "212321",
    "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
    "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121",
    "313121", "211331", "231131", "213113", "213311", "213131", "311123", "311321",
    "331121", "312113", "312311", "332111", "314111", "221411", "431111", "111224",
    "111422", "121124", "121421", "141122", "141221", "112214", "112412", "122114",
    "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
    "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112",
    "421211", "212141", "214121", "412121", "111143", "111341", "131141", "114113",
    "114311", "411113", "411311", "113141", "114131", "311141", "411131", "211412",
    "211214", "211232", "2331112",
];

/** GS1 L-code bit patterns (0..9). */
export const EAN_L_CODES: readonly string[] = [
    "0001101", "0011001", "0010011", "0111101", "0100011",
    "0110001", "0101111", "0111011", "0110111", "0001011",
];

/** GS1 R-code bit patterns: bitwise complement of L-code. */
export const EAN_R_CODES: readonly string[] = EAN_L_CODES.map((bits) =>
    bits.replace(/[01]/g, (c) => (c === "0" ? "1" : "0")),
);

/** GS1 G-code bit patterns: reverse of R-code. */
export const EAN_G_CODES: readonly string[] = EAN_R_CODES.map((bits) =>
    bits.split("").reverse().join(""),
);

const EAN13_PARITY_BY_FIRST_DIGIT: readonly string[] = [
    "LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG",
    "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL",
];

/** Code 39 value order (0..42). */
export const CODE39_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%";

export const CODE39_PATTERNS: Record<string, string> = {
    "0": "111331311",
    "1": "311311113",
    "2": "113311113",
    "3": "313311111",
    "4": "111331113",
    "5": "311331111",
    "6": "113331111",
    "7": "111311313",
    "8": "311311311",
    "9": "113311311",
    A: "311113113",
    B: "113113113",
    C: "313113111",
    D: "111133113",
    E: "311133111",
    F: "113133111",
    G: "111113313",
    H: "311113311",
    I: "113113311",
    J: "111133311",
    K: "311111133",
    L: "113111133",
    M: "313111131",
    N: "111131133",
    O: "311131131",
    P: "113131131",
    Q: "111111333",
    R: "311111331",
    S: "113111331",
    T: "111131331",
    U: "331111113",
    V: "133111113",
    W: "333111111",
    X: "131131113",
    Y: "331131111",
    Z: "133131111",
    "-": "131111313",
    ".": "331111311",
    " ": "133111311",
    "*": "131131311",
    $: "131313111",
    "/": "131311131",
    "+": "131113131",
    "%": "111313131",
};

/** Interleaved 2-of-5 patterns (0..9), 5 elements (1 = narrow, 3 = wide). */
export const ITF_PATTERNS: readonly string[] = [
    "11331", "31113", "13113", "33111", "11313",
    "31311", "13311", "11133", "31131", "13131",
];

export interface BarcodeOptions {
    format?: BarcodeFormat;
    value: string;
    moduleWidth?: number;
    barHeight?: number;
    quietZone?: number;
    showText?: boolean;
    fontSize?: number;
    foregroundColor?: string;
    backgroundColor?: string;
    includeChecksum?: boolean;
}

export interface ResolvedBarcodeOptions {
    format: BarcodeFormat;
    value: string;
    moduleWidth: number;
    barHeight: number;
    quietZone: number;
    showText: boolean;
    fontSize: number;
    foregroundColor: string;
    backgroundColor: string;
    includeChecksum: boolean;
}

export interface BarcodeBar {
    /** X position in module units (relative to barcode start, before quiet zone). */
    x: number;
    /** Width in module units. */
    width: number;
    /** True for EAN/UPC guard bars that extend slightly down when text is shown. */
    guard?: boolean;
}

export interface BarcodeLabelSegment {
    text: string;
    /** Center X coordinate in module units (relative to barcode start). */
    centerX: number;
    /** Optional anchor alignment. */
    align?: "start" | "middle" | "end";
    scale?: number;
}

export interface GeneratedBarcode {
    options: ResolvedBarcodeOptions;
    normalizedValue: string;
    displayText: string;
    checkDigit: string | null;
    totalModules: number;
    svgWidth: number;
    svgHeight: number;
    bars: BarcodeBar[];
    labels: BarcodeLabelSegment[];
    binaryPattern: string;
    svg: string;
}

export function computeGs1CheckDigit(dataDigits: string): number {
    if (!/^\d+$/.test(dataDigits) || dataDigits.length === 0) {
        throw new Error("GS1 check digit calculation requires digits 0–9.");
    }
    let sum = 0;
    for (let i = 0; i < dataDigits.length; i++) {
        const digit = Number(dataDigits[dataDigits.length - 1 - i]);
        const weight = i % 2 === 0 ? 3 : 1;
        sum += digit * weight;
    }
    return (10 - (sum % 10)) % 10;
}

function validateAndNormalizeDigits(
    raw: string,
    dataLen: number,
    formatName: string,
): { normalized: string; checkDigit: string } {
    const trimmed = raw.trim();
    if (!/^\d+$/.test(trimmed)) {
        throw new Error(`${formatName} accepts digits 0–9 only.`);
    }
    const fullLen = dataLen + 1;
    if (trimmed.length === dataLen) {
        const check = String(computeGs1CheckDigit(trimmed));
        return { normalized: `${trimmed}${check}`, checkDigit: check };
    }
    if (trimmed.length === fullLen) {
        const expected = String(computeGs1CheckDigit(trimmed.slice(0, dataLen)));
        if (trimmed[dataLen] !== expected) {
            throw new Error(
                `Invalid ${formatName} check digit "${trimmed[dataLen]}". Expected "${expected}" for ${trimmed.slice(0, dataLen)}.`,
            );
        }
        return { normalized: trimmed, checkDigit: expected };
    }
    throw new Error(
        `${formatName} requires ${dataLen} digits (check digit auto-added) or ${fullLen} digits with a valid check digit.`,
    );
}

export function validateBarcodeOptions(options: BarcodeOptions): ResolvedBarcodeOptions {
    const format = options.format ?? "code128";
    if (!BARCODE_FORMATS.includes(format)) {
        throw new Error(`Unsupported barcode format "${String(format)}".`);
    }

    const value = options.value ?? "";
    if (!value.trim()) {
        throw new Error("Enter a value to encode into a barcode.");
    }

    const moduleWidth = options.moduleWidth ?? DEFAULT_MODULE_WIDTH;
    if (!Number.isInteger(moduleWidth) || moduleWidth < MIN_MODULE_WIDTH || moduleWidth > MAX_MODULE_WIDTH) {
        throw new Error(`Bar width must be a whole number between ${MIN_MODULE_WIDTH} and ${MAX_MODULE_WIDTH} px.`);
    }

    const barHeight = options.barHeight ?? DEFAULT_BAR_HEIGHT;
    if (!Number.isInteger(barHeight) || barHeight < MIN_BAR_HEIGHT || barHeight > MAX_BAR_HEIGHT) {
        throw new Error(`Bar height must be a whole number between ${MIN_BAR_HEIGHT} and ${MAX_BAR_HEIGHT} px.`);
    }

    const quietZone = options.quietZone ?? DEFAULT_QUIET_ZONE;
    if (!Number.isInteger(quietZone) || quietZone < MIN_QUIET_ZONE || quietZone > MAX_QUIET_ZONE) {
        throw new Error(`Quiet zone must be a whole number between ${MIN_QUIET_ZONE} and ${MAX_QUIET_ZONE} modules.`);
    }

    const showText = options.showText ?? true;
    const fontSize = options.fontSize ?? DEFAULT_FONT_SIZE;
    if (!Number.isInteger(fontSize) || fontSize < MIN_FONT_SIZE || fontSize > MAX_FONT_SIZE) {
        throw new Error(`Font size must be a whole number between ${MIN_FONT_SIZE} and ${MAX_FONT_SIZE} px.`);
    }

    const foregroundColor = (options.foregroundColor ?? DEFAULT_FOREGROUND).trim();
    if (!HEX_COLOR_PATTERN.test(foregroundColor)) {
        throw new Error("Bar color must be a 6-digit hex value such as #000000.");
    }

    const backgroundColorRaw = (options.backgroundColor ?? DEFAULT_BACKGROUND).trim();
    const backgroundColor =
        backgroundColorRaw.toLowerCase() === "transparent" ? "transparent" : backgroundColorRaw;
    if (backgroundColor !== "transparent" && !HEX_COLOR_PATTERN.test(backgroundColor)) {
        throw new Error('Background color must be a 6-digit hex value such as #ffffff or "transparent".');
    }

    return {
        format,
        value,
        moduleWidth,
        barHeight,
        quietZone,
        showText,
        fontSize,
        foregroundColor,
        backgroundColor,
        includeChecksum: options.includeChecksum ?? false,
    };
}

function appendWidthsToPattern(widths: string, startAsBar = true): string {
    let bits = "";
    let isBar = startAsBar;
    for (let i = 0; i < widths.length; i++) {
        const count = Number(widths[i]);
        bits += (isBar ? "1" : "0").repeat(count);
        isBar = !isBar;
    }
    return bits;
}

function bitsToBars(bits: string, guardIndices?: Set<number>): BarcodeBar[] {
    const bars: BarcodeBar[] = [];
    let i = 0;
    while (i < bits.length) {
        if (bits[i] !== "1") {
            i++;
            continue;
        }
        const isGuard = guardIndices ? guardIndices.has(i) : false;
        let end = i + 1;
        while (end < bits.length && bits[end] === "1" && (guardIndices ? guardIndices.has(end) === isGuard : true)) {
            end++;
        }
        bars.push({ x: i, width: end - i, ...(isGuard ? { guard: true } : {}) });
        i = end;
    }
    return bars;
}

function encodeCode128(rawValue: string): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string;
    bits: string;
    labels: BarcodeLabelSegment[];
} {
    const value = rawValue;
    if (value.length > 120) {
        throw new Error("Code 128 supports up to 120 characters for readable output.");
    }
    for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code < 32 || code > 126) {
            throw new Error(
                `Code 128 supports printable ASCII characters (codes 32–126). Unsupported character at position ${i + 1}.`,
            );
        }
    }

    const codes: number[] = [];
    let i = 0;
    const isDigitPairRun = (pos: number, neededPairs: number) => {
        const len = neededPairs * 2;
        if (pos + len > value.length) return false;
        for (let j = pos; j < pos + len; j++) {
            const c = value.charCodeAt(j);
            if (c < 48 || c > 57) return false;
        }
        return true;
    };

    let inCodeC = isDigitPairRun(0, 2);
    codes.push(inCodeC ? 105 : 104);

    while (i < value.length) {
        if (inCodeC) {
            if (isDigitPairRun(i, 1)) {
                codes.push(Number(value.slice(i, i + 2)));
                i += 2;
            } else {
                codes.push(100); // Switch to Code B
                inCodeC = false;
            }
        } else {
            // Switch to Code C mid-string if >= 4 digits remain, or >= 2 digits at the very end (>=4 chars saved).
            if (isDigitPairRun(i, 2)) {
                codes.push(99); // Switch to Code C
                inCodeC = true;
            } else {
                codes.push(value.charCodeAt(i) - 32);
                i += 1;
            }
        }
    }

    let weightedSum = codes[0];
    for (let idx = 1; idx < codes.length; idx++) {
        weightedSum += idx * codes[idx];
    }
    const checksum = weightedSum % 103;
    codes.push(checksum);
    codes.push(106); // Stop

    const bits = codes.map((sym) => appendWidthsToPattern(CODE128_PATTERNS[sym], true)).join("");
    return {
        normalizedValue: value,
        displayText: value,
        checkDigit: String(checksum),
        bits,
        labels: [{ text: value, centerX: bits.length / 2, align: "middle" }],
    };
}

function encodeEan13(rawValue: string): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string;
    bits: string;
    guardIndices: Set<number>;
    labels: BarcodeLabelSegment[];
} {
    const { normalized, checkDigit } = validateAndNormalizeDigits(rawValue, 12, "EAN-13");
    const parityPattern = EAN13_PARITY_BY_FIRST_DIGIT[Number(normalized[0])];
    let bits = "101";
    const guardIndices = new Set<number>([0, 1, 2]);

    for (let i = 0; i < 6; i++) {
        const d = Number(normalized[i + 1]);
        bits += parityPattern[i] === "G" ? EAN_G_CODES[d] : EAN_L_CODES[d];
    }

    const centerStart = bits.length; // 45
    bits += "01010";
    guardIndices.add(centerStart + 1);
    guardIndices.add(centerStart + 3);

    for (let i = 7; i < 13; i++) {
        bits += EAN_R_CODES[Number(normalized[i])];
    }

    const rightStart = bits.length; // 92
    bits += "101";
    guardIndices.add(rightStart);
    guardIndices.add(rightStart + 1);
    guardIndices.add(rightStart + 2);

    const labels: BarcodeLabelSegment[] = [
        { text: normalized[0], centerX: -3, align: "end", scale: 0.9 },
        { text: normalized.slice(1, 7), centerX: 3 + 21, align: "middle" },
        { text: normalized.slice(7, 13), centerX: 50 + 21, align: "middle" },
    ];

    return { normalizedValue: normalized, displayText: normalized, checkDigit, bits, guardIndices, labels };
}

function encodeEan8(rawValue: string): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string;
    bits: string;
    guardIndices: Set<number>;
    labels: BarcodeLabelSegment[];
} {
    const { normalized, checkDigit } = validateAndNormalizeDigits(rawValue, 7, "EAN-8");
    let bits = "101";
    const guardIndices = new Set<number>([0, 1, 2]);

    for (let i = 0; i < 4; i++) {
        bits += EAN_L_CODES[Number(normalized[i])];
    }

    const centerStart = bits.length; // 31
    bits += "01010";
    guardIndices.add(centerStart + 1);
    guardIndices.add(centerStart + 3);

    for (let i = 4; i < 8; i++) {
        bits += EAN_R_CODES[Number(normalized[i])];
    }

    const rightStart = bits.length; // 64
    bits += "101";
    guardIndices.add(rightStart);
    guardIndices.add(rightStart + 1);
    guardIndices.add(rightStart + 2);

    const labels: BarcodeLabelSegment[] = [
        { text: normalized.slice(0, 4), centerX: 3 + 14, align: "middle" },
        { text: normalized.slice(4, 8), centerX: 36 + 14, align: "middle" },
    ];

    return { normalizedValue: normalized, displayText: normalized, checkDigit, bits, guardIndices, labels };
}

function encodeUpcA(rawValue: string): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string;
    bits: string;
    guardIndices: Set<number>;
    labels: BarcodeLabelSegment[];
} {
    const { normalized, checkDigit } = validateAndNormalizeDigits(rawValue, 11, "UPC-A");
    let bits = "101";
    const guardIndices = new Set<number>([0, 1, 2]);

    for (let i = 0; i < 6; i++) {
        const chunk = EAN_L_CODES[Number(normalized[i])];
        if (i === 0) {
            for (let k = 0; k < chunk.length; k++) {
                if (chunk[k] === "1") guardIndices.add(bits.length + k);
            }
        }
        bits += chunk;
    }

    const centerStart = bits.length;
    bits += "01010";
    guardIndices.add(centerStart + 1);
    guardIndices.add(centerStart + 3);

    for (let i = 6; i < 12; i++) {
        const chunk = EAN_R_CODES[Number(normalized[i])];
        if (i === 11) {
            for (let k = 0; k < chunk.length; k++) {
                if (chunk[k] === "1") guardIndices.add(bits.length + k);
            }
        }
        bits += chunk;
    }

    const rightStart = bits.length;
    bits += "101";
    guardIndices.add(rightStart);
    guardIndices.add(rightStart + 1);
    guardIndices.add(rightStart + 2);

    const labels: BarcodeLabelSegment[] = [
        { text: normalized[0], centerX: -3, align: "end", scale: 0.85 },
        { text: normalized.slice(1, 6), centerX: 10 + 17.5, align: "middle" },
        { text: normalized.slice(6, 11), centerX: 50 + 17.5, align: "middle" },
        { text: normalized[11], centerX: 98, align: "start", scale: 0.85 },
    ];

    return { normalizedValue: normalized, displayText: normalized, checkDigit, bits, guardIndices, labels };
}

function encodeCode39(rawValue: string, includeChecksum: boolean): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string | null;
    bits: string;
    labels: BarcodeLabelSegment[];
} {
    let body = rawValue.trim().toUpperCase();
    if (body.startsWith("*") && body.endsWith("*") && body.length >= 2) {
        body = body.slice(1, -1);
    }
    if (!body) {
        throw new Error("Enter at least one character for Code 39.");
    }
    if (body.length > 80) {
        throw new Error("Code 39 supports up to 80 characters for readable output.");
    }

    let modSum = 0;
    for (let i = 0; i < body.length; i++) {
        const ch = body[i];
        if (ch === "*") {
            throw new Error("Asterisk (*) is reserved as the Code 39 start/stop character and cannot appear inside the value.");
        }
        const idx = CODE39_ALPHABET.indexOf(ch);
        if (idx === -1) {
            throw new Error(
                `Code 39 supports A–Z, 0–9, space, and - . $ / + %. Unsupported character "${ch}".`,
            );
        }
        modSum += idx;
    }

    let checkDigit: string | null = null;
    let payload = body;
    if (includeChecksum) {
        checkDigit = CODE39_ALPHABET[modSum % 43];
        payload = `${body}${checkDigit}`;
    }

    const wrapped = `*${payload}*`;
    const bitsParts: string[] = [];
    for (let i = 0; i < wrapped.length; i++) {
        bitsParts.push(appendWidthsToPattern(CODE39_PATTERNS[wrapped[i]], true));
        if (i < wrapped.length - 1) {
            bitsParts.push("0"); // inter-character narrow gap
        }
    }
    const bits = bitsParts.join("");
    return {
        normalizedValue: payload,
        displayText: wrapped,
        checkDigit,
        bits,
        labels: [{ text: wrapped, centerX: bits.length / 2, align: "middle" }],
    };
}

function encodeItf14(rawValue: string): {
    normalizedValue: string;
    displayText: string;
    checkDigit: string;
    bits: string;
    labels: BarcodeLabelSegment[];
} {
    const { normalized, checkDigit } = validateAndNormalizeDigits(rawValue, 13, "ITF-14");
    let bits = "1010"; // ITF start pattern
    for (let i = 0; i < normalized.length; i += 2) {
        const barPattern = ITF_PATTERNS[Number(normalized[i])];
        const spacePattern = ITF_PATTERNS[Number(normalized[i + 1])];
        for (let j = 0; j < 5; j++) {
            bits += "1".repeat(Number(barPattern[j]));
            bits += "0".repeat(Number(spacePattern[j]));
        }
    }
    bits += "11101"; // ITF stop pattern (wide bar, narrow space, narrow bar)

    const formatted = `${normalized[0]} ${normalized.slice(1, 3)} ${normalized.slice(3, 8)} ${normalized.slice(8, 13)} ${normalized[13]}`;
    return {
        normalizedValue: normalized,
        displayText: formatted,
        checkDigit,
        bits,
        labels: [{ text: formatted, centerX: bits.length / 2, align: "middle" }],
    };
}

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export function buildBarcodeSvg(params: {
    bars: BarcodeBar[];
    labels: BarcodeLabelSegment[];
    totalModules: number;
    normalizedValue: string;
    options: ResolvedBarcodeOptions;
}): { svg: string; svgWidth: number; svgHeight: number } {
    const { bars, labels, totalModules, normalizedValue, options } = params;
    const {
        moduleWidth,
        barHeight,
        quietZone,
        showText,
        fontSize,
        foregroundColor,
        backgroundColor,
    } = options;

    const topPadding = 10;
    const bottomPadding = showText ? Math.round(fontSize * 1.45) + 8 : 10;
    const guardExtension = showText ? Math.min(8, Math.round(fontSize * 0.45)) : 0;
    const offsetX = quietZone * moduleWidth;
    const svgWidth = (totalModules + quietZone * 2) * moduleWidth;
    const svgHeight = topPadding + barHeight + bottomPadding;

    const parts: string[] = [
        `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" role="img" aria-label="${escapeXml(`${BARCODE_FORMAT_META[options.format].shortLabel} barcode for ${normalizedValue}`)}">`,
    ];

    if (backgroundColor !== "transparent") {
        parts.push(`  <rect width="${svgWidth}" height="${svgHeight}" fill="${backgroundColor}"/>`);
    }

    parts.push(`  <g fill="${foregroundColor}">`);
    for (const bar of bars) {
        const x = offsetX + bar.x * moduleWidth;
        const w = bar.width * moduleWidth;
        const h = bar.guard ? barHeight + guardExtension : barHeight;
        parts.push(`    <rect x="${x}" y="${topPadding}" width="${w}" height="${h}"/>`);
    }
    parts.push("  </g>");

    if (showText) {
        const baselineY = topPadding + barHeight + Math.round(fontSize * 1.15);
        parts.push(
            `  <g fill="${foregroundColor}" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">`,
        );
        for (const label of labels) {
            const x = Math.round((offsetX + label.centerX * moduleWidth) * 100) / 100;
            const anchor = label.align ?? "middle";
            const size = Math.round(fontSize * (label.scale ?? 1));
            parts.push(
                `    <text x="${x}" y="${baselineY}" text-anchor="${anchor}" font-size="${size}">${escapeXml(label.text)}</text>`,
            );
        }
        parts.push("  </g>");
    }

    parts.push("</svg>");
    return { svg: parts.join("\n"), svgWidth, svgHeight };
}

export function generateBarcode(options: BarcodeOptions): GeneratedBarcode {
    const resolved = validateBarcodeOptions(options);
    let normalizedValue = resolved.value;
    let displayText = resolved.value;
    let checkDigit: string | null = null;
    let bits = "";
    let guardIndices: Set<number> | undefined;
    let labels: BarcodeLabelSegment[] = [];

    switch (resolved.format) {
        case "code128": {
            const out = encodeCode128(resolved.value);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            labels = out.labels;
            break;
        }
        case "ean13": {
            const out = encodeEan13(resolved.value);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            guardIndices = out.guardIndices;
            labels = out.labels;
            break;
        }
        case "ean8": {
            const out = encodeEan8(resolved.value);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            guardIndices = out.guardIndices;
            labels = out.labels;
            break;
        }
        case "upca": {
            const out = encodeUpcA(resolved.value);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            guardIndices = out.guardIndices;
            labels = out.labels;
            break;
        }
        case "code39": {
            const out = encodeCode39(resolved.value, resolved.includeChecksum);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            labels = out.labels;
            break;
        }
        case "itf14": {
            const out = encodeItf14(resolved.value);
            normalizedValue = out.normalizedValue;
            displayText = out.displayText;
            checkDigit = out.checkDigit;
            bits = out.bits;
            labels = out.labels;
            break;
        }
    }

    const bars = bitsToBars(bits, guardIndices);
    const totalModules = bits.length;
    const { svg, svgWidth, svgHeight } = buildBarcodeSvg({
        bars,
        labels,
        totalModules,
        normalizedValue,
        options: resolved,
    });

    return {
        options: resolved,
        normalizedValue,
        displayText,
        checkDigit,
        totalModules,
        svgWidth,
        svgHeight,
        bars,
        labels,
        binaryPattern: bits,
        svg,
    };
}

export function parseBarcodeOptionsFromFields(
    fields: Record<string, string> = {},
    fallbackText = "",
): BarcodeOptions {
    const format = (fields.format?.trim() || "code128") as BarcodeFormat;
    const value =
        fields.value !== undefined && fields.value !== ""
            ? fields.value
            : fallbackText !== ""
            ? fallbackText
            : fields.a ?? "";

    const parseIntField = (raw: string | undefined, label: string): number | undefined => {
        if (raw === undefined || raw.trim() === "") return undefined;
        const n = Number(raw.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n)) {
            throw new Error(`Invalid ${label} "${raw}". Enter a whole number.`);
        }
        return n;
    };

    return {
        format,
        value,
        moduleWidth: parseIntField(fields.moduleWidth, "bar width"),
        barHeight: parseIntField(fields.barHeight, "bar height"),
        quietZone: parseIntField(fields.quietZone, "quiet zone"),
        fontSize: parseIntField(fields.fontSize, "font size"),
        showText:
            fields.showText === undefined
                ? true
                : fields.showText !== "false" && fields.showText !== "0",
        foregroundColor: fields.foregroundColor || undefined,
        backgroundColor: fields.backgroundColor || undefined,
        includeChecksum: fields.includeChecksum === "true" || fields.includeChecksum === "1",
    };
}
