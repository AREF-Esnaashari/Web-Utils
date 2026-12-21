export const PASSWORD_GENERATOR_MODES = ["random", "passphrase"] as const;

export type PasswordGeneratorMode = (typeof PASSWORD_GENERATOR_MODES)[number];

export const PASSPHRASE_SEPARATORS = ["-", "_", ".", " ", ""] as const;

export type PassphraseSeparator = (typeof PASSPHRASE_SEPARATORS)[number];

export const MIN_PASSWORD_LENGTH = 4;
export const MAX_PASSWORD_LENGTH = 128;
export const DEFAULT_PASSWORD_LENGTH = 16;

export const MIN_WORD_COUNT = 3;
export const MAX_WORD_COUNT = 12;
export const DEFAULT_WORD_COUNT = 5;

export const MIN_PASSWORD_COUNT = 1;
export const MAX_PASSWORD_COUNT = 50;
export const DEFAULT_PASSWORD_COUNT = 1;

export const MAX_EXCLUDE_CHARS = 64;

export const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
export const NUMBER_CHARS = "0123456789";
export const DEFAULT_SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?/";

const AMBIGUOUS_SET = new Set(["0", "O", "o", "1", "l", "I"]);

/**
 * 256 distinct everyday words (8 bits of entropy per word).
 */
export const PASSPHRASE_WORDS: readonly string[] = [
    "amber", "anchor", "angel", "antler", "apple", "apron", "arbor", "arcade",
    "arrow", "aspen", "atlas", "audio", "autumn", "badge", "baker", "bamboo",
    "banjo", "barge", "barley", "barrel", "basin", "beacon", "beaver", "belfry",
    "berry", "bicycle", "birch", "bison", "blanket", "blazer", "blossom", "bobcat",
    "bonfire", "bonnet", "boulder", "branch", "breeze", "bridge", "bronze", "brook",
    "bucket", "buffalo", "builder", "cabin", "cactus", "cairn", "camera", "candle",
    "canopy", "canyon", "canvas", "carbon", "caravan", "carpet", "carver", "castle",
    "cedar", "cellar", "chalk", "chalice", "cherry", "chisel", "cider", "cinder",
    "circle", "citadel", "clamor", "clover", "cobble", "cobalt", "coconut", "coffee",
    "comet", "compass", "condor", "copper", "coral", "corner", "corral", "cotton",
    "cougar", "county", "covert", "cradle", "crater", "creek", "cricket", "crimson",
    "crown", "crystal", "cubby", "current", "cypress", "dagger", "daisy", "dancer",
    "dawn", "desert", "diamond", "dolphin", "domino", "donkey", "dragon", "drawer",
    "drizzle", "drum", "dune", "eagle", "earth", "echo", "eclipse", "elder",
    "ember", "emerald", "engine", "enigma", "epoch", "ermine", "falcon", "feather",
    "fender", "fern", "fiddle", "field", "figure", "finch", "fir", "flame",
    "flannel", "flicker", "flint", "flower", "flute", "forest", "fossil", "fountain",
    "fox", "frost", "gable", "galaxy", "garden", "garlic", "garnet", "gazelle",
    "geyser", "ginger", "glacier", "glade", "glider", "globe", "gopher", "granite",
    "gravel", "griffin", "grove", "guitar", "harbor", "harvest", "hawk", "hazel",
    "hearth", "heather", "helmet", "heron", "hickory", "hollow", "honey", "horizon",
    "hornet", "hound", "humble", "hunter", "icicle", "iguana", "indigo", "inlet",
    "island", "ivory", "jacket", "jade", "jaguar", "jasper", "javelin", "jersey",
    "jester", "jigsaw", "juniper", "kayak", "kestrel", "kettle", "kingdom", "kiosk",
    "kitten", "knuckle", "koala", "lagoon", "lantern", "larch", "lark", "laser",
    "lattice", "laurel", "lava", "ledger", "legend", "lemon", "leopard", "lichen",
    "lilac", "linden", "linen", "lizard", "lobster", "locket", "locust", "lodge",
    "lofty", "lumber", "lunar", "lynx", "magnet", "magpie", "mahogany", "mallow",
    "mammoth", "mango", "mantel", "maple", "marble", "marina", "market", "marmot",
    "martin", "meadow", "melon", "mercury", "mesa", "meteor", "mineral", "minnow",
    "mitten", "mosaic", "nebula", "nectar", "nickel", "nomad", "nutmeg", "oak",
    "oasis", "ocean", "olive", "onyx", "opal", "orbit", "orchid", "otter",
];

export type RandomBytesProvider = (length: number) => Uint8Array;

export interface PasswordGeneratorOptions {
    mode?: PasswordGeneratorMode;
    length?: number;
    uppercase?: boolean;
    lowercase?: boolean;
    numbers?: boolean;
    symbols?: boolean;
    customSymbols?: string;
    excludeAmbiguous?: boolean;
    excludeCharacters?: string;
    requireEverySelectedSet?: boolean;
    wordCount?: number;
    separator?: PassphraseSeparator;
    capitalize?: boolean;
    includeNumber?: boolean;
    count?: number;
}

export interface ResolvedPasswordGeneratorOptions {
    mode: PasswordGeneratorMode;
    length: number;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    customSymbols: string;
    excludeAmbiguous: boolean;
    excludeCharacters: string;
    requireEverySelectedSet: boolean;
    wordCount: number;
    separator: PassphraseSeparator;
    capitalize: boolean;
    includeNumber: boolean;
    count: number;
}

export interface GeneratedPasswordEntry {
    index: number;
    value: string;
    length: number;
    entropyBits: number;
}

export interface PasswordStrengthSummary {
    level: "weak" | "fair" | "strong" | "very-strong" | "maximum";
    label: string;
    score: number; // 0..100
    entropyBits: number;
    crackTimeLabel: string;
}

export interface PasswordGenerationResult {
    options: ResolvedPasswordGeneratorOptions;
    passwords: GeneratedPasswordEntry[];
    poolSize: number;
    entropyBits: number;
    strength: PasswordStrengthSummary;
}

export function defaultRandomBytes(length: number): Uint8Array {
    if (typeof globalThis.crypto?.getRandomValues !== "function") {
        throw new Error("Cryptographic random generation requires Web Crypto (crypto.getRandomValues).");
    }
    const out = new Uint8Array(length);
    const maxChunk = 65536;
    for (let offset = 0; offset < length; offset += maxChunk) {
        globalThis.crypto.getRandomValues(out.subarray(offset, Math.min(offset + maxChunk, length)));
    }
    return out;
}

/** Unbiased integer in `[0, max)` via rejection sampling over CSPRNG bytes. */
function nextUnbiasedInt(max: number, getRandomBytes: RandomBytesProvider): number {
    if (max <= 1) return 0;
    if (max <= 256) {
        const limit = 256 - (256 % max);
        while (true) {
            const buf = getRandomBytes(16);
            if (buf.length === 0) throw new Error("Random byte provider returned no bytes.");
            for (let i = 0; i < buf.length; i++) {
                if (buf[i] < limit) return buf[i] % max;
            }
        }
    }

    const range = 0x1_0000_0000;
    const limit = range - (range % max);
    while (true) {
        const buf = getRandomBytes(4);
        if (buf.length < 4) throw new Error("Random byte provider returned fewer than 4 bytes.");
        const value = ((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0;
        if (value < limit) return value % max;
    }
}

function dedupeChars(source: string): string {
    const seen = new Set<string>();
    let out = "";
    for (const ch of source) {
        if (!seen.has(ch)) {
            seen.add(ch);
            out += ch;
        }
    }
    return out;
}

function buildActiveSets(options: ResolvedPasswordGeneratorOptions): { sets: string[]; combined: string } {
    const excluded = new Set(Array.from(options.excludeCharacters));
    const filter = (raw: string) =>
        dedupeChars(
            Array.from(raw)
                .filter((ch) => (!options.excludeAmbiguous || !AMBIGUOUS_SET.has(ch)) && !excluded.has(ch))
                .join(""),
        );

    const sets: string[] = [];
    if (options.uppercase) sets.push(filter(UPPERCASE_CHARS));
    if (options.lowercase) sets.push(filter(LOWERCASE_CHARS));
    if (options.numbers) sets.push(filter(NUMBER_CHARS));
    if (options.symbols) sets.push(filter(options.customSymbols));

    if (sets.length === 0) {
        throw new Error("Select at least one character set (Uppercase, Lowercase, Numbers, or Symbols).");
    }

    const nonEmptySets = sets.filter((s) => s.length > 0);
    if (nonEmptySets.length === 0) {
        throw new Error("No characters remain in the selected sets after applying exclusions.");
    }
    if (options.requireEverySelectedSet && nonEmptySets.length < sets.length) {
        throw new Error("One or more selected character sets have zero remaining characters after exclusions.");
    }
    if (options.requireEverySelectedSet && options.length < nonEmptySets.length) {
        throw new Error(
            `Password length must be at least ${nonEmptySets.length} to include every selected character set.`,
        );
    }

    const combined = dedupeChars(nonEmptySets.join(""));
    return { sets: nonEmptySets, combined };
}

export function validatePasswordGeneratorOptions(
    options: PasswordGeneratorOptions = {},
): ResolvedPasswordGeneratorOptions {
    const mode = options.mode ?? "random";
    if (!PASSWORD_GENERATOR_MODES.includes(mode)) {
        throw new Error(`Unsupported mode "${String(mode)}". Expected "random" or "passphrase".`);
    }

    const length = options.length ?? DEFAULT_PASSWORD_LENGTH;
    if (!Number.isInteger(length) || length < MIN_PASSWORD_LENGTH || length > MAX_PASSWORD_LENGTH) {
        throw new Error(
            `Password length must be a whole number between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH}.`,
        );
    }

    const count = options.count ?? DEFAULT_PASSWORD_COUNT;
    if (!Number.isInteger(count) || count < MIN_PASSWORD_COUNT || count > MAX_PASSWORD_COUNT) {
        throw new Error(`Quantity must be a whole number between ${MIN_PASSWORD_COUNT} and ${MAX_PASSWORD_COUNT}.`);
    }

    const wordCount = options.wordCount ?? DEFAULT_WORD_COUNT;
    if (!Number.isInteger(wordCount) || wordCount < MIN_WORD_COUNT || wordCount > MAX_WORD_COUNT) {
        throw new Error(`Word count must be a whole number between ${MIN_WORD_COUNT} and ${MAX_WORD_COUNT}.`);
    }

    const separator = options.separator ?? "-";
    if (!PASSPHRASE_SEPARATORS.includes(separator)) {
        throw new Error("Invalid passphrase separator.");
    }

    const excludeCharacters = options.excludeCharacters ?? "";
    if (excludeCharacters.length > MAX_EXCLUDE_CHARS) {
        throw new Error(`Excluded characters cannot exceed ${MAX_EXCLUDE_CHARS} characters.`);
    }
    if (/[\r\n\0]/.test(excludeCharacters)) {
        throw new Error("Excluded characters cannot contain line breaks.");
    }

    const customSymbolsRaw = options.customSymbols ?? DEFAULT_SYMBOLS;
    if (/[\r\n\0\s]/.test(customSymbolsRaw)) {
        throw new Error("Custom symbols cannot contain whitespace or line breaks.");
    }

    const resolved: ResolvedPasswordGeneratorOptions = {
        mode,
        length,
        uppercase: options.uppercase ?? true,
        lowercase: options.lowercase ?? true,
        numbers: options.numbers ?? true,
        symbols: options.symbols ?? true,
        customSymbols: customSymbolsRaw || DEFAULT_SYMBOLS,
        excludeAmbiguous: options.excludeAmbiguous ?? false,
        excludeCharacters,
        requireEverySelectedSet: options.requireEverySelectedSet ?? true,
        wordCount,
        separator,
        capitalize: options.capitalize ?? true,
        includeNumber: options.includeNumber ?? false,
        count,
    };

    if (resolved.mode === "random") {
        buildActiveSets(resolved);
    }

    return resolved;
}

export function formatCrackTimeFromEntropy(entropyBits: number): string {
    // Assumes 10^10 offline guesses/sec (modern GPU cluster) at median 50% keyspace search: 2^(bits - 1) / 1e10.
    if (entropyBits <= 0) return "Instant";
    const log10Seconds = (entropyBits - 1) * Math.LOG10E * Math.LN2 - 10;
    if (log10Seconds < 0) return "Instant";
    const seconds = 10 ** Math.min(log10Seconds, 300);
    if (seconds < 60) return `${Math.max(1, Math.round(seconds))} sec`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 86400 * 365.25) return `${Math.round(seconds / 86400)} days`;
    const years = seconds / (86400 * 365.25);
    if (years < 1000) return `${Math.round(years)} years`;
    if (years < 1_000_000) return `${Math.round(years / 1000)}K years`;
    if (years < 1_000_000_000) return `${Math.round(years / 1_000_000)}M years`;
    return "Centuries+";
}

export function describePasswordStrength(entropyBits: number): PasswordStrengthSummary {
    const rounded = Math.round(entropyBits * 10) / 10;
    const score = Math.min(100, Math.max(4, Math.round((entropyBits / 128) * 100)));
    const crackTimeLabel = formatCrackTimeFromEntropy(entropyBits);

    if (entropyBits < 40) {
        return { level: "weak", label: "Weak", score, entropyBits: rounded, crackTimeLabel };
    }
    if (entropyBits < 60) {
        return { level: "fair", label: "Fair", score, entropyBits: rounded, crackTimeLabel };
    }
    if (entropyBits < 80) {
        return { level: "strong", label: "Strong", score, entropyBits: rounded, crackTimeLabel };
    }
    if (entropyBits < 120) {
        return { level: "very-strong", label: "Very Strong", score, entropyBits: rounded, crackTimeLabel };
    }
    return { level: "maximum", label: "Maximum", score, entropyBits: rounded, crackTimeLabel };
}

function shuffleWithCsprng<T>(items: T[], getRandomBytes: RandomBytesProvider): T[] {
    for (let i = items.length - 1; i > 0; i--) {
        const j = nextUnbiasedInt(i + 1, getRandomBytes);
        const tmp = items[i];
        items[i] = items[j];
        items[j] = tmp;
    }
    return items;
}

export function generatePasswords(
    options: PasswordGeneratorOptions = {},
    getRandomBytes: RandomBytesProvider = defaultRandomBytes,
): PasswordGenerationResult {
    const resolved = validatePasswordGeneratorOptions(options);
    const passwords: GeneratedPasswordEntry[] = [];

    if (resolved.mode === "random") {
        const { sets, combined } = buildActiveSets(resolved);
        const poolSize = combined.length;
        const entropyBits = Math.round(resolved.length * Math.log2(poolSize) * 10) / 10;

        for (let i = 0; i < resolved.count; i++) {
            const chars: string[] = [];
            if (resolved.requireEverySelectedSet) {
                for (const set of sets) {
                    chars.push(set[nextUnbiasedInt(set.length, getRandomBytes)]);
                }
            }
            while (chars.length < resolved.length) {
                chars.push(combined[nextUnbiasedInt(combined.length, getRandomBytes)]);
            }
            shuffleWithCsprng(chars, getRandomBytes);
            const value = chars.join("");
            passwords.push({
                index: i + 1,
                value,
                length: value.length,
                entropyBits,
            });
        }

        return {
            options: resolved,
            passwords,
            poolSize,
            entropyBits,
            strength: describePasswordStrength(entropyBits),
        };
    }

    const poolSize = PASSPHRASE_WORDS.length;
    const baseEntropy = resolved.wordCount * Math.log2(poolSize);
    const numberBonusEntropy = resolved.includeNumber ? Math.log2(100) : 0;
    const entropyBits = Math.round((baseEntropy + numberBonusEntropy) * 10) / 10;

    for (let i = 0; i < resolved.count; i++) {
        const words: string[] = [];
        for (let w = 0; w < resolved.wordCount; w++) {
            const word = PASSPHRASE_WORDS[nextUnbiasedInt(poolSize, getRandomBytes)];
            words.push(resolved.capitalize ? word[0].toUpperCase() + word.slice(1) : word);
        }
        if (resolved.includeNumber) {
            const suffix = String(nextUnbiasedInt(100, getRandomBytes)).padStart(2, "0");
            words[words.length - 1] = `${words[words.length - 1]}${suffix}`;
        }
        const value = words.join(resolved.separator);
        passwords.push({
            index: i + 1,
            value,
            length: value.length,
            entropyBits,
        });
    }

    return {
        options: resolved,
        passwords,
        poolSize,
        entropyBits,
        strength: describePasswordStrength(entropyBits),
    };
}

export function formatPasswordsReport(result: PasswordGenerationResult): string {
    return result.passwords.map((entry) => entry.value).join("\n");
}

function escapeCsvCell(value: string): string {
    return `"${value.replace(/"/g, '""')}"`;
}

export function formatPasswordsCsv(result: PasswordGenerationResult): string {
    const header = "index,password,length,entropy_bits";
    const rows = result.passwords.map(
        (entry) => `${entry.index},${escapeCsvCell(entry.value)},${entry.length},${entry.entropyBits}`,
    );
    return [header, ...rows].join("\n");
}

export function formatPasswordsJson(result: PasswordGenerationResult): string {
    return JSON.stringify(
        {
            mode: result.options.mode,
            poolSize: result.poolSize,
            entropyBits: result.entropyBits,
            strength: result.strength.label,
            estimatedCrackTime: result.strength.crackTimeLabel,
            count: result.passwords.length,
            passwords: result.passwords,
        },
        null,
        2,
    );
}

export function parsePasswordGeneratorOptionsFromFields(
    fields: Record<string, string> = {},
): PasswordGeneratorOptions {
    const mode = (fields.mode?.trim() || "random") as PasswordGeneratorMode;
    const parseBool = (key: string, fallback: boolean): boolean => {
        const raw = fields[key];
        if (raw === undefined || raw.trim() === "") return fallback;
        if (raw === "true" || raw === "1") return true;
        if (raw === "false" || raw === "0") return false;
        throw new Error(`Invalid boolean value "${raw}" for ${key}.`);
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

    return {
        mode,
        length: parseIntOpt("length", "length"),
        uppercase: parseBool("uppercase", true),
        lowercase: parseBool("lowercase", true),
        numbers: parseBool("numbers", true),
        symbols: parseBool("symbols", true),
        customSymbols: fields.customSymbols || undefined,
        excludeAmbiguous: parseBool("excludeAmbiguous", false),
        excludeCharacters: fields.excludeCharacters ?? "",
        requireEverySelectedSet: parseBool("requireEverySelectedSet", true),
        wordCount: parseIntOpt("wordCount", "word count"),
        separator: (fields.separator !== undefined ? fields.separator : "-") as PassphraseSeparator,
        capitalize: parseBool("capitalize", true),
        includeNumber: parseBool("includeNumber", false),
        count: parseIntOpt("count", "count"),
    };
}
