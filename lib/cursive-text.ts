/**
 * DOM-free Unicode cursive and calligraphic text conversion used by
 * /cursive-text-generator and the MCP server.
 */

export type CursiveStyleId =
    | "script"
    | "bold-script"
    | "italic-serif"
    | "bold-italic"
    | "fraktur"
    | "bold-fraktur";

export type CursiveDigitMode = "keep" | "bold";
export type CursiveCaseMode = "preserve" | "lower" | "upper" | "title";

export interface CursiveStyleMeta {
    id: CursiveStyleId;
    label: string;
    description: string;
}

export const CURSIVE_STYLES: readonly CursiveStyleMeta[] = [
    {
        id: "script",
        label: "Cursive (Script)",
        description: "Classic Unicode mathematical script handwriting",
    },
    {
        id: "bold-script",
        label: "Bold Cursive",
        description: "Thick calligraphic script for headings and bios",
    },
    {
        id: "italic-serif",
        label: "Italic Serif",
        description: "Slanted editorial serif letters",
    },
    {
        id: "bold-italic",
        label: "Bold Italic",
        description: "Heavy slanted serif letters",
    },
    {
        id: "fraktur",
        label: "Gothic (Fraktur)",
        description: "Blackletter calligraphic style",
    },
    {
        id: "bold-fraktur",
        label: "Bold Gothic",
        description: "Heavy blackletter calligraphic style",
    },
] as const;

export const CURSIVE_STYLE_IDS: readonly CursiveStyleId[] = CURSIVE_STYLES.map((style) => style.id);
export const CURSIVE_DIGIT_MODES: readonly CursiveDigitMode[] = ["keep", "bold"];
export const CURSIVE_CASE_MODES: readonly CursiveCaseMode[] = ["preserve", "lower", "upper", "title"];

export interface CursiveTextOptions {
    style: CursiveStyleId;
    digits: CursiveDigitMode;
    caseMode: CursiveCaseMode;
}

export const DEFAULT_CURSIVE_TEXT_OPTIONS: CursiveTextOptions = {
    style: "script",
    digits: "keep",
    caseMode: "preserve",
};

export interface CursiveTextResult {
    text: string;
    style: CursiveStyleId;
    convertedCount: number;
    unchangedCount: number;
}

export interface CursiveStylePreview extends CursiveStyleMeta {
    text: string;
    convertedCount: number;
}

// Unicode Mathematical Alphanumeric Symbols contain a handful of pre-existing
// Letterlike Symbols in the BMP that act as code point holes in the main blocks.
const SCRIPT_UPPER_EXCEPTIONS: Record<number, number> = {
    1: 0x212c, // B -> ℬ
    4: 0x2130, // E -> ℰ
    5: 0x2131, // F -> ℱ
    7: 0x210b, // H -> ℋ
    8: 0x2110, // I -> ℐ
    11: 0x2112, // L -> ℒ
    12: 0x2133, // M -> ℳ
    17: 0x211b, // R -> ℛ
};

const SCRIPT_LOWER_EXCEPTIONS: Record<number, number> = {
    4: 0x212f, // e -> ℯ
    6: 0x210a, // g -> ℊ
    14: 0x2134, // o -> ℴ
};

const ITALIC_SERIF_LOWER_EXCEPTIONS: Record<number, number> = {
    7: 0x210e, // h -> ℎ
};

const FRAKTUR_UPPER_EXCEPTIONS: Record<number, number> = {
    2: 0x212d, // C -> ℭ
    7: 0x210c, // H -> ℌ
    8: 0x2111, // I -> ℑ
    17: 0x211c, // R -> ℜ
    25: 0x2128, // Z -> ℨ
};

interface AlphabetSpec {
    upperBase: number;
    lowerBase: number;
    upperExceptions?: Record<number, number>;
    lowerExceptions?: Record<number, number>;
}

const ALPHABET_SPECS: Record<CursiveStyleId, AlphabetSpec> = {
    script: {
        upperBase: 0x1d49c,
        lowerBase: 0x1d4b6,
        upperExceptions: SCRIPT_UPPER_EXCEPTIONS,
        lowerExceptions: SCRIPT_LOWER_EXCEPTIONS,
    },
    "bold-script": {
        upperBase: 0x1d4d0,
        lowerBase: 0x1d4ea,
    },
    "italic-serif": {
        upperBase: 0x1d434,
        lowerBase: 0x1d44e,
        lowerExceptions: ITALIC_SERIF_LOWER_EXCEPTIONS,
    },
    "bold-italic": {
        upperBase: 0x1d468,
        lowerBase: 0x1d482,
    },
    fraktur: {
        upperBase: 0x1d504,
        lowerBase: 0x1d51e,
        upperExceptions: FRAKTUR_UPPER_EXCEPTIONS,
    },
    "bold-fraktur": {
        upperBase: 0x1d56c,
        lowerBase: 0x1d586,
    },
};

function buildAlphabetMap(spec: AlphabetSpec): Record<string, string> {
    const map: Record<string, string> = {};
    for (let i = 0; i < 26; i += 1) {
        const upperChar = String.fromCharCode(65 + i);
        const lowerChar = String.fromCharCode(97 + i);
        const upperCode = spec.upperExceptions?.[i] ?? spec.upperBase + i;
        const lowerCode = spec.lowerExceptions?.[i] ?? spec.lowerBase + i;
        map[upperChar] = String.fromCodePoint(upperCode);
        map[lowerChar] = String.fromCodePoint(lowerCode);
    }
    return map;
}

const STYLE_MAPS: Record<CursiveStyleId, Record<string, string>> = {
    script: buildAlphabetMap(ALPHABET_SPECS.script),
    "bold-script": buildAlphabetMap(ALPHABET_SPECS["bold-script"]),
    "italic-serif": buildAlphabetMap(ALPHABET_SPECS["italic-serif"]),
    "bold-italic": buildAlphabetMap(ALPHABET_SPECS["bold-italic"]),
    fraktur: buildAlphabetMap(ALPHABET_SPECS.fraktur),
    "bold-fraktur": buildAlphabetMap(ALPHABET_SPECS["bold-fraktur"]),
};

const BOLD_DIGITS: Record<string, string> = Object.fromEntries(
    Array.from({ length: 10 }, (_, digit) => [String(digit), String.fromCodePoint(0x1d7ec + digit)]),
);

function applyCaseMode(text: string, caseMode: CursiveCaseMode): string {
    if (caseMode === "lower") return text.toLowerCase();
    if (caseMode === "upper") return text.toUpperCase();
    if (caseMode === "title") {
        return text.replace(/\b([A-Za-z])([A-Za-z]*)/g, (_, first: string, rest: string) => {
            return `${first.toUpperCase()}${rest.toLowerCase()}`;
        });
    }
    return text;
}

export function validateCursiveTextOptions(
    partial: Partial<CursiveTextOptions> = {},
): CursiveTextOptions {
    const merged: CursiveTextOptions = {
        ...DEFAULT_CURSIVE_TEXT_OPTIONS,
        ...partial,
    };
    if (!CURSIVE_STYLE_IDS.includes(merged.style)) {
        throw new Error(`Unknown cursive style "${String(merged.style)}". Choose one of: ${CURSIVE_STYLE_IDS.join(", ")}.`);
    }
    if (!CURSIVE_DIGIT_MODES.includes(merged.digits)) {
        throw new Error(`"digits" must be one of: ${CURSIVE_DIGIT_MODES.join(", ")}.`);
    }
    if (!CURSIVE_CASE_MODES.includes(merged.caseMode)) {
        throw new Error(`"caseMode" must be one of: ${CURSIVE_CASE_MODES.join(", ")}.`);
    }
    return merged;
}

/**
 * Converts plain ASCII letters (and optionally digits) into Unicode cursive or
 * calligraphic characters while keeping punctuation, whitespace and emoji intact.
 */
export function generateCursiveText(
    input: string,
    options: Partial<CursiveTextOptions> = {},
): CursiveTextResult {
    if (typeof input !== "string") {
        throw new Error("The input must be text.");
    }
    if (!input.trim()) {
        throw new Error("Enter some text to convert to cursive.");
    }
    const resolved = validateCursiveTextOptions(options);
    const cased = applyCaseMode(input, resolved.caseMode);
    const charMap = STYLE_MAPS[resolved.style];

    let output = "";
    let convertedCount = 0;
    let unchangedCount = 0;

    for (const ch of cased) {
        const mapped = charMap[ch] ?? (resolved.digits === "bold" ? BOLD_DIGITS[ch] : undefined);
        if (mapped) {
            output += mapped;
            convertedCount += 1;
        } else {
            output += ch;
            unchangedCount += 1;
        }
    }

    return {
        text: output,
        style: resolved.style,
        convertedCount,
        unchangedCount,
    };
}

export function generateAllCursiveStyles(
    input: string,
    options: Partial<Omit<CursiveTextOptions, "style">> = {},
): CursiveStylePreview[] {
    return CURSIVE_STYLES.map((meta) => {
        const result = generateCursiveText(input, { ...options, style: meta.id });
        return {
            ...meta,
            text: result.text,
            convertedCount: result.convertedCount,
        };
    });
}

export function parseCursiveOptionsFromFields(fields: Record<string, string>): CursiveTextOptions {
    const rawStyle = fields.style?.trim().toLowerCase();
    const rawDigits = fields.digits?.trim().toLowerCase();
    const rawCase = fields.caseMode?.trim().toLowerCase();
    return validateCursiveTextOptions({
        style: (rawStyle || DEFAULT_CURSIVE_TEXT_OPTIONS.style) as CursiveStyleId,
        digits: (rawDigits || DEFAULT_CURSIVE_TEXT_OPTIONS.digits) as CursiveDigitMode,
        caseMode: (rawCase || DEFAULT_CURSIVE_TEXT_OPTIONS.caseMode) as CursiveCaseMode,
    });
}
