/**
 * DOM-free 7-bit ASCII (0-127) dataset, lookup, filtering, and export helpers
 * used by /ascii-table and the MCP server.
 */

export type AsciiCharacterCategory =
    | "control"
    | "whitespace"
    | "digit"
    | "uppercase"
    | "lowercase"
    | "punctuation";

export type AsciiCategoryFilter =
    | "all"
    | "printable"
    | "control"
    | "letters"
    | "digits"
    | "punctuation";

export const ASCII_CATEGORIES: readonly AsciiCategoryFilter[] = [
    "all",
    "printable",
    "control",
    "letters",
    "digits",
    "punctuation",
];

export interface AsciiEntry {
    code: number;
    hex: string;
    octal: string;
    binary: string;
    symbol: string;
    char: string;
    name: string;
    category: AsciiCharacterCategory;
    printable: boolean;
    escape: string;
    htmlEntity: string;
}

const CONTROL_CHARS: Record<number, { symbol: string; name: string; escape?: string }> = {
    0: { symbol: "NUL", name: "Null", escape: "\\0" },
    1: { symbol: "SOH", name: "Start of Heading" },
    2: { symbol: "STX", name: "Start of Text" },
    3: { symbol: "ETX", name: "End of Text" },
    4: { symbol: "EOT", name: "End of Transmission" },
    5: { symbol: "ENQ", name: "Enquiry" },
    6: { symbol: "ACK", name: "Acknowledge" },
    7: { symbol: "BEL", name: "Bell", escape: "\\a" },
    8: { symbol: "BS", name: "Backspace", escape: "\\b" },
    9: { symbol: "TAB", name: "Horizontal Tab", escape: "\\t" },
    10: { symbol: "LF", name: "Line Feed", escape: "\\n" },
    11: { symbol: "VT", name: "Vertical Tab", escape: "\\v" },
    12: { symbol: "FF", name: "Form Feed", escape: "\\f" },
    13: { symbol: "CR", name: "Carriage Return", escape: "\\r" },
    14: { symbol: "SO", name: "Shift Out" },
    15: { symbol: "SI", name: "Shift In" },
    16: { symbol: "DLE", name: "Data Link Escape" },
    17: { symbol: "DC1", name: "Device Control 1 (XON)" },
    18: { symbol: "DC2", name: "Device Control 2" },
    19: { symbol: "DC3", name: "Device Control 3 (XOFF)" },
    20: { symbol: "DC4", name: "Device Control 4" },
    21: { symbol: "NAK", name: "Negative Acknowledge" },
    22: { symbol: "SYN", name: "Synchronous Idle" },
    23: { symbol: "ETB", name: "End of Transmission Block" },
    24: { symbol: "CAN", name: "Cancel" },
    25: { symbol: "EM", name: "End of Medium" },
    26: { symbol: "SUB", name: "Substitute" },
    27: { symbol: "ESC", name: "Escape", escape: "\\x1B" },
    28: { symbol: "FS", name: "File Separator" },
    29: { symbol: "GS", name: "Group Separator" },
    30: { symbol: "RS", name: "Record Separator" },
    31: { symbol: "US", name: "Unit Separator" },
    127: { symbol: "DEL", name: "Delete" },
};

const PRINTABLE_NAMES: Record<number, string> = {
    32: "Space",
    33: "Exclamation mark",
    34: "Double quote",
    35: "Number sign / Hash",
    36: "Dollar sign",
    37: "Percent sign",
    38: "Ampersand",
    39: "Single quote / Apostrophe",
    40: "Left parenthesis",
    41: "Right parenthesis",
    42: "Asterisk",
    43: "Plus sign",
    44: "Comma",
    45: "Hyphen / Minus",
    46: "Period / Dot",
    47: "Forward slash",
    58: "Colon",
    59: "Semicolon",
    60: "Less-than sign",
    61: "Equals sign",
    62: "Greater-than sign",
    63: "Question mark",
    64: "At sign",
    91: "Left square bracket",
    92: "Backslash",
    93: "Right square bracket",
    94: "Caret / Circumflex",
    95: "Underscore",
    96: "Grave accent / Backtick",
    123: "Left curly brace",
    124: "Vertical bar / Pipe",
    125: "Right curly brace",
    126: "Tilde",
};

const NAMED_HTML: Record<number, string> = {
    34: "&quot;",
    38: "&amp;",
    39: "&apos;",
    60: "&lt;",
    62: "&gt;",
};

const PRINTABLE_ESCAPES: Record<number, string> = {
    34: '\\"',
    39: "\\'",
    92: "\\\\",
};

function describePrintable(code: number, ch: string): {
    name: string;
    category: AsciiCharacterCategory;
} {
    if (code === 32) return { name: "Space", category: "whitespace" };
    if (code >= 48 && code <= 57) return { name: `Digit ${ch}`, category: "digit" };
    if (code >= 65 && code <= 90) return { name: `Uppercase ${ch}`, category: "uppercase" };
    if (code >= 97 && code <= 122) return { name: `Lowercase ${ch}`, category: "lowercase" };
    return { name: PRINTABLE_NAMES[code] ?? ch, category: "punctuation" };
}

export const ASCII_TABLE: readonly AsciiEntry[] = Array.from({ length: 128 }, (_, code) => {
    const hex = code.toString(16).toUpperCase().padStart(2, "0");
    const octal = code.toString(8).padStart(3, "0");
    const binary = code.toString(2).padStart(8, "0");
    const char = String.fromCharCode(code);
    const control = CONTROL_CHARS[code];

    if (control) {
        return {
            code,
            hex,
            octal,
            binary,
            symbol: control.symbol,
            char,
            name: control.name,
            category: "control" as const,
            printable: false,
            escape: control.escape ?? "",
            htmlEntity: `&#${code};`,
        };
    }

    const info = describePrintable(code, char);
    return {
        code,
        hex,
        octal,
        binary,
        symbol: code === 32 ? "SP" : char,
        char,
        name: info.name,
        category: info.category,
        printable: true,
        escape: PRINTABLE_ESCAPES[code] ?? "",
        htmlEntity: NAMED_HTML[code] ?? `&#${code};`,
    };
});

export interface AsciiLookupResult {
    entry: AsciiEntry | null;
    error: string | null;
}

export function validateAsciiCategory(category: string): AsciiCategoryFilter {
    const normalized = category.trim().toLowerCase() as AsciiCategoryFilter;
    if (!ASCII_CATEGORIES.includes(normalized)) {
        throw new Error(`Unknown ASCII category "${category}". Choose one of: ${ASCII_CATEGORIES.join(", ")}.`);
    }
    return normalized;
}

/**
 * Looks up a single ASCII entry from a decimal code (65), hex (0x41, \x41),
 * binary (0b01000001), octal (0o101), control mnemonic (LF, NUL, SP), or single character (A).
 * Returns an explicit error for out-of-range numeric codes or non-ASCII characters.
 */
export function lookupAsciiQuery(rawQuery: string): AsciiLookupResult {
    if (typeof rawQuery !== "string") {
        return { entry: null, error: "Search query must be text." };
    }
    // Single whitespace character like " " is a valid ASCII space lookup when length === 1.
    if (rawQuery.length === 1) {
        const code = rawQuery.codePointAt(0)!;
        if (code <= 127) {
            return { entry: ASCII_TABLE[code], error: null };
        }
        return {
            entry: null,
            error: `"${rawQuery}" (U+${code.toString(16).toUpperCase().padStart(4, "0")}) is outside 7-bit ASCII (0–127).`,
        };
    }

    const trimmed = rawQuery.trim();
    if (!trimmed) return { entry: null, error: null };

    // Single astral character (e.g. emoji surrogate pair, JS length 2, codePoint > 127)
    if ([...trimmed].length === 1) {
        const code = trimmed.codePointAt(0)!;
        if (code <= 127) return { entry: ASCII_TABLE[code], error: null };
        return {
            entry: null,
            error: `"${trimmed}" (U+${code.toString(16).toUpperCase().padStart(4, "0")}) is outside 7-bit ASCII (0–127).`,
        };
    }

    let parsedCode: number | null = null;
    if (/^-?\d+$/.test(trimmed)) {
        parsedCode = Number.parseInt(trimmed, 10);
    } else if (/^(?:0x|\\x)[0-9a-f]+$/i.test(trimmed)) {
        parsedCode = Number.parseInt(trimmed.replace(/^(?:0x|\\x)/i, ""), 16);
    } else if (/^0b[01]+$/i.test(trimmed)) {
        parsedCode = Number.parseInt(trimmed.slice(2), 2);
    } else if (/^0o[0-7]+$/i.test(trimmed)) {
        parsedCode = Number.parseInt(trimmed.slice(2), 8);
    }

    if (parsedCode !== null) {
        if (!Number.isInteger(parsedCode) || parsedCode < 0 || parsedCode > 127) {
            return {
                entry: null,
                error: `Code ${trimmed} is out of range. Standard ASCII codes run from 0 to 127 (0x00 to 0x7F).`,
            };
        }
        return { entry: ASCII_TABLE[parsedCode], error: null };
    }

    const upper = trimmed.toUpperCase();
    const bySymbol = ASCII_TABLE.find((entry) => entry.symbol.toUpperCase() === upper);
    if (bySymbol) return { entry: bySymbol, error: null };

    return { entry: null, error: null };
}

export function matchesAsciiCategory(entry: AsciiEntry, category: AsciiCategoryFilter): boolean {
    if (category === "all") return true;
    if (category === "printable") return entry.printable;
    if (category === "control") return entry.category === "control";
    if (category === "digits") return entry.category === "digit";
    if (category === "letters") return entry.category === "uppercase" || entry.category === "lowercase";
    return entry.category === "punctuation" || entry.category === "whitespace";
}

export function filterAsciiTable(options: {
    query?: string;
    category?: AsciiCategoryFilter;
} = {}): { entries: AsciiEntry[]; lookup: AsciiLookupResult } {
    const category = options.category ? validateAsciiCategory(options.category) : "all";
    const query = options.query ?? "";
    const lookup = lookupAsciiQuery(query);
    if (lookup.error) {
        return { entries: [], lookup };
    }

    const byCategory = ASCII_TABLE.filter((entry) => matchesAsciiCategory(entry, category));
    if (lookup.entry && query.length === 1) {
        return {
            entries: byCategory.filter((entry) => entry.code === lookup.entry!.code),
            lookup,
        };
    }

    const needle = query.trim().toLowerCase();
    if (!needle) {
        return { entries: byCategory, lookup };
    }

    const entries = byCategory.filter((entry) => {
        if (lookup.entry && entry.code === lookup.entry.code) return true;
        return (
            String(entry.code) === needle ||
            entry.hex.toLowerCase().includes(needle.replace(/^0x/, "")) ||
            entry.octal.includes(needle) ||
            entry.binary.includes(needle.replace(/^0b/, "")) ||
            entry.symbol.toLowerCase().includes(needle) ||
            entry.name.toLowerCase().includes(needle) ||
            entry.escape.toLowerCase().includes(needle)
        );
    });

    return { entries, lookup };
}

export function formatAsciiTableText(entries: readonly AsciiEntry[]): string {
    const header = "DEC\tHEX\tOCT\tBIN\tSYM\tNAME";
    const rows = entries.map(
        (entry) =>
            `${entry.code}\t0x${entry.hex}\t${entry.octal}\t${entry.binary}\t${entry.symbol}\t${entry.name}`,
    );
    return [header, ...rows].join("\n");
}

function escapeCsvCell(value: string): string {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    if (/[",\r\n]/.test(safe)) {
        return `"${safe.replace(/"/g, '""')}"`;
    }
    return safe;
}

export function formatAsciiTableCsv(entries: readonly AsciiEntry[]): string {
    const header = "dec,hex,octal,binary,symbol,name,category,escape,html_entity";
    const rows = entries.map((entry) =>
        [
            String(entry.code),
            `0x${entry.hex}`,
            entry.octal,
            entry.binary,
            entry.symbol,
            entry.name,
            entry.category,
            entry.escape,
            entry.htmlEntity,
        ]
            .map(escapeCsvCell)
            .join(","),
    );
    return [header, ...rows].join("\n");
}

export function runAsciiTableTool(text: string, fields: Record<string, string> = {}): string {
    const category = fields.category ? validateAsciiCategory(fields.category) : "all";
    const { entries, lookup } = filterAsciiTable({ query: text, category });
    if (lookup.error) {
        throw new Error(lookup.error);
    }
    if (entries.length === 0) {
        throw new Error(`No ASCII characters matched "${text.trim()}".`);
    }
    if (lookup.entry && entries.length === 1) {
        const e = lookup.entry;
        return [
            `Decimal: ${e.code}`,
            `Hex: 0x${e.hex}`,
            `Octal: ${e.octal}`,
            `Binary: ${e.binary}`,
            `Symbol: ${e.symbol}`,
            `Name: ${e.name}`,
            `Category: ${e.category}`,
            `HTML Entity: ${e.htmlEntity}`,
            ...(e.escape ? [`Escape: ${e.escape}`] : []),
        ].join("\n");
    }
    return formatAsciiTableText(entries);
}
