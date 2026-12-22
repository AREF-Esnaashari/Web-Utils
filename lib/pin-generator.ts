export const PIN_MODES = [
    "numeric",
    "numeric-no-zero",
    "hex",
    "alphanumeric",
] as const;

export type PinMode = (typeof PIN_MODES)[number];

export const PIN_SEPARATORS = ["none", "dash", "space"] as const;

export type PinSeparator = (typeof PIN_SEPARATORS)[number];

export const PIN_GROUP_SIZES = [0, 2, 3, 4] as const;

export type PinGroupSize = (typeof PIN_GROUP_SIZES)[number];

export const MIN_PIN_LENGTH = 3;
export const MAX_PIN_LENGTH = 32;
export const DEFAULT_PIN_LENGTH = 6;

export const MIN_PIN_COUNT = 1;
export const MAX_PIN_COUNT = 100;
export const DEFAULT_PIN_COUNT = 1;

const MAX_GENERATION_ATTEMPTS = 1000;

export const PIN_MODE_LABELS: Record<PinMode, string> = {
    numeric: "Numeric (0–9)",
    "numeric-no-zero": "Digits without zero (1–9)",
    hex: "Hexadecimal (0–9, A–F)",
    alphanumeric: "Alphanumeric (0–9, A–Z)",
};

export interface PinPreset {
    id: string;
    label: string;
    mode: PinMode;
    length: number;
    groupSize: PinGroupSize;
    separator: PinSeparator;
    excludeAmbiguous: boolean;
    uniqueCharacters: boolean;
    avoidSequential: boolean;
}

export const PIN_PRESETS: readonly PinPreset[] = [
    {
        id: "atm-4",
        label: "4-Digit ATM / Card",
        mode: "numeric",
        length: 4,
        groupSize: 0,
        separator: "none",
        excludeAmbiguous: false,
        uniqueCharacters: false,
        avoidSequential: true,
    },
    {
        id: "passcode-6",
        label: "6-Digit Passcode",
        mode: "numeric",
        length: 6,
        groupSize: 3,
        separator: "space",
        excludeAmbiguous: false,
        uniqueCharacters: false,
        avoidSequential: true,
    },
    {
        id: "vault-8",
        label: "8-Digit Vault PIN",
        mode: "numeric",
        length: 8,
        groupSize: 4,
        separator: "dash",
        excludeAmbiguous: false,
        uniqueCharacters: false,
        avoidSequential: true,
    },
    {
        id: "recovery-12",
        label: "12-Digit Recovery",
        mode: "numeric",
        length: 12,
        groupSize: 4,
        separator: "dash",
        excludeAmbiguous: false,
        uniqueCharacters: false,
        avoidSequential: true,
    },
    {
        id: "alpha-6",
        label: "6-Char Code (A–Z, 0–9)",
        mode: "alphanumeric",
        length: 6,
        groupSize: 3,
        separator: "dash",
        excludeAmbiguous: true,
        uniqueCharacters: false,
        avoidSequential: true,
    },
];

export type RandomBytesProvider = (length: number) => Uint8Array;

export interface PinOptions {
    mode?: PinMode;
    length?: number;
    count?: number;
    groupSize?: PinGroupSize;
    separator?: PinSeparator;
    uniqueCharacters?: boolean;
    avoidSequential?: boolean;
    excludeAmbiguous?: boolean;
}

export interface ResolvedPinOptions {
    mode: PinMode;
    length: number;
    count: number;
    groupSize: PinGroupSize;
    separator: PinSeparator;
    uniqueCharacters: boolean;
    avoidSequential: boolean;
    excludeAmbiguous: boolean;
}

export interface GeneratedPinEntry {
    index: number;
    raw: string;
    formatted: string;
}

export interface PinStrengthInfo {
    level: "short" | "moderate" | "strong" | "very-strong";
    label: string;
    score: number;
    entropyBits: number;
    combinationsLabel: string;
    guidance: string;
}

export interface PinGenerationResult {
    options: ResolvedPinOptions;
    charset: string;
    poolSize: number;
    entropyBits: number;
    combinations: number;
    strength: PinStrengthInfo;
    pins: GeneratedPinEntry[];
}

export function defaultRandomBytes(length: number): Uint8Array {
    if (typeof globalThis.crypto?.getRandomValues !== "function") {
        throw new Error("Secure PIN generation requires Web Crypto (crypto.getRandomValues).");
    }
    const out = new Uint8Array(length);
    const maxChunk = 65536;
    for (let offset = 0; offset < length; offset += maxChunk) {
        globalThis.crypto.getRandomValues(out.subarray(offset, Math.min(offset + maxChunk, length)));
    }
    return out;
}

function nextUnbiasedInt(max: number, getRandomBytes: RandomBytesProvider): number {
    if (max <= 1) return 0;
    const limit = 256 - (256 % max);
    while (true) {
        const buf = getRandomBytes(16);
        if (buf.length === 0) {
            throw new Error("Random byte provider returned no bytes.");
        }
        for (let i = 0; i < buf.length; i++) {
            if (buf[i] < limit) {
                return buf[i] % max;
            }
        }
    }
}

export function getPinCharset(mode: PinMode, excludeAmbiguous: boolean): string {
    switch (mode) {
        case "numeric":
            return "0123456789";
        case "numeric-no-zero":
            return "123456789";
        case "hex":
            return "0123456789ABCDEF";
        case "alphanumeric":
            return excludeAmbiguous
                ? "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"
                : "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
}

export function validatePinOptions(options: PinOptions = {}): ResolvedPinOptions {
    const mode = options.mode ?? "numeric";
    if (!PIN_MODES.includes(mode)) {
        throw new Error(
            `Unsupported PIN mode "${String(mode)}". Expected one of: ${PIN_MODES.join(", ")}.`,
        );
    }

    const length = options.length ?? DEFAULT_PIN_LENGTH;
    if (!Number.isInteger(length) || length < MIN_PIN_LENGTH || length > MAX_PIN_LENGTH) {
        throw new Error(
            `PIN length must be a whole number between ${MIN_PIN_LENGTH} and ${MAX_PIN_LENGTH}.`,
        );
    }

    const count = options.count ?? DEFAULT_PIN_COUNT;
    if (!Number.isInteger(count) || count < MIN_PIN_COUNT || count > MAX_PIN_COUNT) {
        throw new Error(
            `Batch quantity must be a whole number between ${MIN_PIN_COUNT} and ${MAX_PIN_COUNT}.`,
        );
    }

    const groupSize = options.groupSize ?? 0;
    if (!PIN_GROUP_SIZES.includes(groupSize)) {
        throw new Error(`Group size must be one of: ${PIN_GROUP_SIZES.join(", ")}.`);
    }

    const separator = options.separator ?? "none";
    if (!PIN_SEPARATORS.includes(separator)) {
        throw new Error(
            `Unsupported separator "${String(separator)}". Expected one of: ${PIN_SEPARATORS.join(", ")}.`,
        );
    }

    const excludeAmbiguous = options.excludeAmbiguous ?? false;
    const uniqueCharacters = options.uniqueCharacters ?? false;
    const avoidSequential = options.avoidSequential ?? false;

    const charset = getPinCharset(mode, excludeAmbiguous);
    if (uniqueCharacters && length > charset.length) {
        throw new Error(
            `Cannot generate a ${length}-character PIN without repeating characters (${PIN_MODE_LABELS[mode]} has ${charset.length} unique characters).`,
        );
    }

    return {
        mode,
        length,
        count,
        groupSize,
        separator,
        uniqueCharacters,
        avoidSequential,
        excludeAmbiguous,
    };
}

/**
 * Checks whether a PIN consists of a single repeated character or contains any 3+
 * strictly ascending/descending ASCII step-1 sequence (e.g. 123, 987, ABC).
 */
export function hasWeakPinPattern(raw: string): boolean {
    if (raw.length < 3) return false;

    let allEqual = true;
    for (let i = 1; i < raw.length; i++) {
        if (raw[i] !== raw[0]) {
            allEqual = false;
            break;
        }
    }
    if (allEqual) return true;

    for (let i = 0; i <= raw.length - 3; i++) {
        const c0 = raw.charCodeAt(i);
        const c1 = raw.charCodeAt(i + 1);
        const c2 = raw.charCodeAt(i + 2);
        const d1 = c1 - c0;
        const d2 = c2 - c1;
        if ((d1 === 1 && d2 === 1) || (d1 === -1 && d2 === -1)) {
            return true;
        }
    }
    return false;
}

export function formatPinWithGrouping(
    raw: string,
    groupSize: PinGroupSize,
    separator: PinSeparator,
): string {
    if (groupSize === 0 || separator === "none" || raw.length <= groupSize) {
        return raw;
    }
    const glue = separator === "dash" ? "-" : " ";
    const chunks: string[] = [];
    for (let i = 0; i < raw.length; i += groupSize) {
        chunks.push(raw.slice(i, i + groupSize));
    }
    return chunks.join(glue);
}

export function computePinCombinations(
    poolSize: number,
    length: number,
    uniqueCharacters: boolean,
): number {
    if (uniqueCharacters) {
        let total = 1;
        for (let i = 0; i < length; i++) {
            total *= poolSize - i;
        }
        return total;
    }
    return poolSize ** length;
}

export function computePinEntropyBits(
    poolSize: number,
    length: number,
    uniqueCharacters: boolean,
): number {
    let bits = 0;
    if (uniqueCharacters) {
        for (let i = 0; i < length; i++) {
            bits += Math.log2(poolSize - i);
        }
    } else {
        bits = length * Math.log2(poolSize);
    }
    return Math.round(bits * 10) / 10;
}

export function formatCombinationsLabel(combinations: number): string {
    if (combinations <= 999_999_999_999) {
        return combinations.toLocaleString("en-US");
    }
    const [mantissa, exp] = combinations.toExponential(2).split("e+");
    return `${mantissa} × 10^${exp}`;
}

export function describePinStrength(
    entropyBits: number,
    combinations: number,
): PinStrengthInfo {
    const combinationsLabel = formatCombinationsLabel(combinations);
    const score = Math.min(100, Math.max(10, Math.round((entropyBits / 64) * 100)));

    if (entropyBits < 20) {
        return {
            level: "short",
            label: "Short PIN (Rate-limit dependent)",
            score,
            entropyBits,
            combinationsLabel,
            guidance: "Best suited for hardware or login flows locked after 3–10 failed attempts.",
        };
    }
    if (entropyBits < 32) {
        return {
            level: "moderate",
            label: "Moderate PIN",
            score,
            entropyBits,
            combinationsLabel,
            guidance: "Suitable for device passcodes and rate-limited two-factor prompts.",
        };
    }
    if (entropyBits < 50) {
        return {
            level: "strong",
            label: "Strong PIN",
            score,
            entropyBits,
            combinationsLabel,
            guidance: "Good resistance against online guessing and short-window attacks.",
        };
    }
    return {
        level: "very-strong",
        label: "Very Strong Code",
        score,
        entropyBits,
        combinationsLabel,
        guidance: "High search space suitable for long recovery codes and vaults.",
    };
}

function sampleRawPin(
    charset: string,
    options: ResolvedPinOptions,
    getRandomBytes: RandomBytesProvider,
): string {
    for (let attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt++) {
        let raw = "";
        if (options.uniqueCharacters) {
            const pool = charset.split("");
            for (let i = pool.length - 1; i > 0; i--) {
                const j = nextUnbiasedInt(i + 1, getRandomBytes);
                [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            raw = pool.slice(0, options.length).join("");
        } else {
            const chars: string[] = [];
            for (let i = 0; i < options.length; i++) {
                chars.push(charset[nextUnbiasedInt(charset.length, getRandomBytes)]);
            }
            raw = chars.join("");
        }

        if (options.avoidSequential && hasWeakPinPattern(raw)) {
            continue;
        }
        return raw;
    }

    throw new Error("Unable to generate a PIN matching the active uniqueness and pattern constraints.");
}

export function generatePins(
    options: PinOptions = {},
    getRandomBytes: RandomBytesProvider = defaultRandomBytes,
): PinGenerationResult {
    const resolved = validatePinOptions(options);
    const charset = getPinCharset(resolved.mode, resolved.excludeAmbiguous);
    const poolSize = charset.length;
    const combinations = computePinCombinations(poolSize, resolved.length, resolved.uniqueCharacters);
    const entropyBits = computePinEntropyBits(poolSize, resolved.length, resolved.uniqueCharacters);

    const pins: GeneratedPinEntry[] = [];
    for (let i = 0; i < resolved.count; i++) {
        const raw = sampleRawPin(charset, resolved, getRandomBytes);
        pins.push({
            index: i + 1,
            raw,
            formatted: formatPinWithGrouping(raw, resolved.groupSize, resolved.separator),
        });
    }

    return {
        options: resolved,
        charset,
        poolSize,
        entropyBits,
        combinations,
        strength: describePinStrength(entropyBits, combinations),
        pins,
    };
}

export function formatPinsReport(result: PinGenerationResult): string {
    return result.pins.map((pin) => pin.formatted).join("\n");
}

function escapeCsvCell(value: string): string {
    return `"${value.replace(/"/g, '""')}"`;
}

export function formatPinsCsv(result: PinGenerationResult): string {
    const header = "index,pin,raw_pin,length,mode,entropy_bits";
    const rows = result.pins.map(
        (pin) =>
            `${pin.index},${escapeCsvCell(pin.formatted)},${escapeCsvCell(pin.raw)},${pin.raw.length},${result.options.mode},${result.entropyBits}`,
    );
    return [header, ...rows].join("\n");
}

export function formatPinsJson(result: PinGenerationResult): string {
    return JSON.stringify(
        {
            mode: result.options.mode,
            length: result.options.length,
            poolSize: result.poolSize,
            groupSize: result.options.groupSize,
            separator: result.options.separator,
            uniqueCharacters: result.options.uniqueCharacters,
            avoidSequential: result.options.avoidSequential,
            excludeAmbiguous: result.options.excludeAmbiguous,
            entropyBits: result.entropyBits,
            combinations:
                result.combinations <= Number.MAX_SAFE_INTEGER
                    ? String(result.combinations)
                    : result.combinations.toExponential(4),
            combinationsLabel: result.strength.combinationsLabel,
            strength: result.strength.label,
            count: result.pins.length,
            pins: result.pins,
        },
        null,
        2,
    );
}

export function parsePinOptionsFromFields(fields: Record<string, string> = {}): PinOptions {
    const parseBool = (key: string, fallback: boolean): boolean => {
        const raw = fields[key];
        if (raw === undefined || raw.trim() === "") return fallback;
        if (raw === "true" || raw === "1") return true;
        if (raw === "false" || raw === "0") return false;
        throw new Error(`Invalid boolean "${raw}" for ${key}.`);
    };

    const parseIntOpt = (key: string, label: string): number | undefined => {
        const raw = fields[key];
        if (raw === undefined || raw.trim() === "") return undefined;
        const n = Number(raw.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n)) {
            throw new Error(`Invalid ${label} "${raw}". Enter a whole number.`);
        }
        return n;
    };

    const groupRaw = parseIntOpt("groupSize", "group size");

    return {
        mode: (fields.mode?.trim() || "numeric") as PinMode,
        length: parseIntOpt("length", "PIN length"),
        count: parseIntOpt("count", "count"),
        groupSize: groupRaw as PinGroupSize | undefined,
        separator: (fields.separator?.trim() || "none") as PinSeparator,
        uniqueCharacters: parseBool("uniqueCharacters", false),
        avoidSequential: parseBool("avoidSequential", false),
        excludeAmbiguous: parseBool("excludeAmbiguous", false),
    };
}
