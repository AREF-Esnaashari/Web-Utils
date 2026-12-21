export const PASSPHRASE_CASE_MODES = [
    "title",
    "lower",
    "upper",
    "alternating",
    "random-upper",
] as const;

export type PassphraseCaseMode = (typeof PASSPHRASE_CASE_MODES)[number];

export const PASSPHRASE_SEPARATORS = ["-", "_", ".", " ", ",", ""] as const;

export type PassphraseSeparator = (typeof PASSPHRASE_SEPARATORS)[number];

export const PASSPHRASE_SYMBOLS = "!@#$%&*?";

export const MIN_WORD_COUNT = 3;
export const MAX_WORD_COUNT = 15;
export const DEFAULT_WORD_COUNT = 5;

export const MIN_BATCH_COUNT = 1;
export const MAX_BATCH_COUNT = 50;
export const DEFAULT_BATCH_COUNT = 1;

/**
 * 512 distinct, everyday English words (9.0 bits of entropy per word).
 */
export const PASSPHRASE_WORDLIST: readonly string[] = [
    "acorn", "agate", "alder", "algae", "alley", "almond", "alpaca", "amber",
    "anchor", "angel", "angle", "anise", "antler", "anvil", "apple", "apricot",
    "apron", "arbor", "arcade", "arch", "arctic", "arena", "armor", "arrow",
    "aspen", "aster", "atlas", "attic", "audio", "aurora", "autumn", "avenue",
    "avocado", "awning", "axis", "azalea", "baboon", "bacon", "badge", "badger",
    "bagel", "baker", "balance", "balcony", "ballast", "balloon", "bamboo", "banana",
    "bandana", "banjo", "banker", "banner", "banyan", "barber", "barge", "barley",
    "barn", "barrel", "basalt", "basil", "basin", "basket", "bassoon", "beacon",
    "beaker", "beaver", "beetle", "belfry", "bell", "bench", "berry", "bicycle",
    "birch", "biscuit", "bison", "blanket", "blazer", "blizzard", "blossom", "bluff",
    "board", "bobcat", "boiler", "bonfire", "bonnet", "booklet", "boomerang", "border",
    "botany", "bottle", "boulder", "bouquet", "bowler", "boxcar", "bracelet", "bramble",
    "branch", "brass", "bread", "breeze", "brick", "bridge", "bridle", "brigade",
    "brioche", "brisket", "bronze", "brook", "broom", "buckle", "bucket", "buddha",
    "budget", "buffalo", "buffer", "bugle", "builder", "bulletin", "bumper", "bundle",
    "bunker", "buoy", "burrow", "bushel", "butter", "button", "buzzard", "bypass",
    "cabana", "cabbage", "cabin", "cabinet", "cable", "cactus", "cadence", "cairn",
    "calico", "camera", "camper", "canal", "canary", "candle", "candy", "canine",
    "canister", "canoe", "canopy", "canteen", "canton", "canvas", "canyon", "cape",
    "capsule", "captain", "caramel", "caravan", "carbon", "cardinal", "cargo", "caribou",
    "carnation", "carpenter", "carpet", "carriage", "carrot", "carton", "carver", "cascade",
    "cashew", "casing", "cassette", "castle", "catalog", "catfish", "catnip", "cattle",
    "cavalry", "cavern", "cedar", "celery", "cellar", "cello", "cement", "center",
    "ceramic", "cereal", "chain", "chalet", "chalice", "chalk", "chamber", "chamois",
    "channel", "chapel", "chapter", "charcoal", "charger", "chariot", "charter", "chateau",
    "checker", "cheddar", "cheetah", "chemist", "cherry", "chess", "chestnut", "chime",
    "chimney", "chisel", "chive", "choice", "chorus", "chrome", "chutney", "cicada",
    "cider", "cigar", "cilantro", "cinder", "cinema", "cinnamon", "circle", "circuit",
    "citadel", "citron", "citrus", "clamor", "clarinet", "classic", "clay", "cliff",
    "climate", "clipper", "cloak", "clock", "closet", "cloud", "clover", "clown",
    "cluster", "coach", "coaster", "cobalt", "cobble", "cobra", "coconut", "cocoon",
    "coffee", "coffin", "cognac", "collar", "college", "colony", "column", "combat",
    "comet", "comfort", "comma", "compass", "comrade", "concert", "conch", "condor",
    "conifer", "console", "contour", "convoy", "cookie", "cooler", "copper", "coral",
    "cordial", "cornea", "corner", "cornet", "corral", "corset", "cosmos", "costume",
    "cottage", "cotton", "cougar", "council", "counter", "country", "county", "couple",
    "coupon", "courier", "course", "court", "covert", "cowboy", "coyote", "cradle",
    "craft", "cranberry", "crane", "crater", "crayon", "creamer", "creek", "crescent",
    "crest", "cricket", "crimson", "crisp", "crocus", "croquet", "crowbar", "crown",
    "cruiser", "crumble", "crunch", "crystal", "cubby", "cuckoo", "culvert", "cupboard",
    "curfew", "curtain", "cushion", "custard", "custom", "cutlass", "cyclist", "cyclone",
    "cylinder", "cypress", "dagger", "dahlia", "dairy", "daisy", "damask", "dancer",
    "dandelion", "dapple", "dart", "dashboard", "dawn", "daybreak", "beaconry", "decibel",
    "deck", "decoy", "deer", "delta", "deluxe", "denim", "depot", "desert",
    "desk", "dessert", "detail", "detour", "device", "diadem", "diagram", "dial",
    "diamond", "diary", "diesel", "digger", "digital", "dignity", "dilemma", "dimple",
    "diner", "dinghy", "dinner", "dinosaur", "diode", "diploma", "dirigible", "disco",
    "dish", "disk", "display", "distill", "divan", "diver", "divider", "dock",
    "doctor", "dodge", "dogwood", "doily", "dollar", "dolphin", "domain", "dome",
    "domino", "donkey", "donut", "doodle", "doorbell", "dormer", "dosage", "double",
    "dough", "dove", "dowel", "downpour", "draft", "dragon", "drain", "drapery",
    "drawer", "dreamer", "dresser", "drift", "drill", "driver", "drizzle", "drone",
    "droplet", "drum", "dryad", "duchess", "duckling", "duet", "duffel", "dugout",
    "duke", "dune", "dungeon", "duplex", "durum", "dusk", "duster", "dustpan",
    "dweller", "dynamo", "eagle", "earring", "earth", "easel", "easter", "ebony",
    "echo", "eclipse", "ecology", "economy", "eddy", "edge", "editor", "eel",
    "effort", "eggplant", "egret", "elbow", "elder", "electra", "element", "elephant",
    "elevator", "elm", "embassy", "ember", "emblem", "emerald", "empire", "enamel",
    "encore", "ending", "endive", "energy", "engine", "enigma", "enlist", "ensign",
    "entry", "envelope", "envoy", "enzyme", "epoch", "equator", "equinox", "ermine",
    "errand", "escape", "eskimo", "espresso", "estate", "etching", "ethanol", "ether",
    "ethics", "eucalyptus", "evening", "event", "evergreen", "example", "excerpt", "excess",
    "fable", "fabric", "facade", "falcon", "feather", "fennel", "fern", "festival",
    "fiddle", "field", "figment", "filter", "finch", "firefly", "fjord", "flannel",
];

export type RandomBytesProvider = (length: number) => Uint8Array;

export interface PassphraseOptions {
    wordCount?: number;
    separator?: PassphraseSeparator;
    caseMode?: PassphraseCaseMode;
    uniqueWords?: boolean;
    includeNumber?: boolean;
    includeSymbol?: boolean;
    count?: number;
}

export interface ResolvedPassphraseOptions {
    wordCount: number;
    separator: PassphraseSeparator;
    caseMode: PassphraseCaseMode;
    uniqueWords: boolean;
    includeNumber: boolean;
    includeSymbol: boolean;
    count: number;
}

export interface GeneratedPassphraseEntry {
    index: number;
    value: string;
    words: string[];
    charLength: number;
    entropyBits: number;
}

export interface PassphraseStrengthInfo {
    level: "standard" | "strong" | "very-strong" | "maximum";
    label: string;
    score: number;
    entropyBits: number;
    offlineCrackLabel: string;
}

export interface PassphraseGenerationResult {
    options: ResolvedPassphraseOptions;
    passphrases: GeneratedPassphraseEntry[];
    wordlistSize: number;
    entropyBits: number;
    strength: PassphraseStrengthInfo;
}

export function defaultRandomBytes(length: number): Uint8Array {
    if (typeof globalThis.crypto?.getRandomValues !== "function") {
        throw new Error("Secure passphrase generation requires Web Crypto (crypto.getRandomValues).");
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

export function validatePassphraseOptions(options: PassphraseOptions = {}): ResolvedPassphraseOptions {
    const wordCount = options.wordCount ?? DEFAULT_WORD_COUNT;
    if (!Number.isInteger(wordCount) || wordCount < MIN_WORD_COUNT || wordCount > MAX_WORD_COUNT) {
        throw new Error(`Word count must be a whole number between ${MIN_WORD_COUNT} and ${MAX_WORD_COUNT}.`);
    }

    const separator = options.separator ?? "-";
    if (!PASSPHRASE_SEPARATORS.includes(separator)) {
        throw new Error("Unsupported separator. Choose hyphen, underscore, period, space, comma, or none.");
    }

    const caseMode = options.caseMode ?? "title";
    if (!PASSPHRASE_CASE_MODES.includes(caseMode)) {
        throw new Error(
            `Unsupported case mode "${String(caseMode)}". Expected one of: ${PASSPHRASE_CASE_MODES.join(", ")}.`,
        );
    }

    const count = options.count ?? DEFAULT_BATCH_COUNT;
    if (!Number.isInteger(count) || count < MIN_BATCH_COUNT || count > MAX_BATCH_COUNT) {
        throw new Error(`Batch quantity must be a whole number between ${MIN_BATCH_COUNT} and ${MAX_BATCH_COUNT}.`);
    }

    return {
        wordCount,
        separator,
        caseMode,
        uniqueWords: options.uniqueWords ?? false,
        includeNumber: options.includeNumber ?? false,
        includeSymbol: options.includeSymbol ?? false,
        count,
    };
}

export function computePassphraseEntropyBits(options: ResolvedPassphraseOptions): number {
    const n = PASSPHRASE_WORDLIST.length;
    let bits = 0;
    if (options.uniqueWords) {
        for (let i = 0; i < options.wordCount; i++) {
            bits += Math.log2(n - i);
        }
    } else {
        bits = options.wordCount * Math.log2(n);
    }

    if (options.caseMode === "random-upper") {
        bits += Math.log2(options.wordCount);
    }
    if (options.includeNumber) {
        bits += Math.log2(100 * options.wordCount);
    }
    if (options.includeSymbol) {
        bits += Math.log2(PASSPHRASE_SYMBOLS.length * options.wordCount);
    }
    return Math.round(bits * 10) / 10;
}

export function describePassphraseStrength(entropyBits: number): PassphraseStrengthInfo {
    const log10Seconds = (entropyBits - 1) * Math.LOG10E * Math.LN2 - 10; // 10^10 guesses/sec GPU rig
    let offlineCrackLabel = "Centuries+";
    if (log10Seconds < 0) offlineCrackLabel = "Instant";
    else if (log10Seconds < 12) {
        const sec = 10 ** log10Seconds;
        if (sec < 60) offlineCrackLabel = `${Math.max(1, Math.round(sec))} sec`;
        else if (sec < 3600) offlineCrackLabel = `${Math.round(sec / 60)} min`;
        else if (sec < 86400) offlineCrackLabel = `${Math.round(sec / 3600)} hours`;
        else if (sec < 86400 * 365.25) offlineCrackLabel = `${Math.round(sec / 86400)} days`;
        else {
            const years = sec / (86400 * 365.25);
            if (years < 1000) offlineCrackLabel = `${Math.round(years)} years`;
            else if (years < 1_000_000) offlineCrackLabel = `${Math.round(years / 1000)}K years`;
            else offlineCrackLabel = "Centuries+";
        }
    }

    const score = Math.min(100, Math.max(12, Math.round((entropyBits / 90) * 100)));
    if (entropyBits < 45) {
        return { level: "standard", label: "Fair (Standard accounts)", score, entropyBits, offlineCrackLabel };
    }
    if (entropyBits < 60) {
        return { level: "strong", label: "Strong", score, entropyBits, offlineCrackLabel };
    }
    if (entropyBits < 80) {
        return { level: "very-strong", label: "Very Strong", score, entropyBits, offlineCrackLabel };
    }
    return { level: "maximum", label: "Maximum Assurance", score, entropyBits, offlineCrackLabel };
}

function applyWordCase(word: string, index: number, caseMode: PassphraseCaseMode, upperSlot: number): string {
    switch (caseMode) {
        case "lower":
            return word.toLowerCase();
        case "upper":
            return word.toUpperCase();
        case "title":
            return word[0].toUpperCase() + word.slice(1);
        case "alternating":
            return index % 2 === 0 ? word[0].toUpperCase() + word.slice(1) : word.toLowerCase();
        case "random-upper":
            return index === upperSlot ? word.toUpperCase() : word.toLowerCase();
    }
}

export function generatePassphrases(
    options: PassphraseOptions = {},
    getRandomBytes: RandomBytesProvider = defaultRandomBytes,
): PassphraseGenerationResult {
    const resolved = validatePassphraseOptions(options);
    const entropyBits = computePassphraseEntropyBits(resolved);
    const passphrases: GeneratedPassphraseEntry[] = [];

    for (let i = 0; i < resolved.count; i++) {
        const chosen: string[] = [];
        const usedIndices = new Set<number>();

        while (chosen.length < resolved.wordCount) {
            const idx = nextUnbiasedInt(PASSPHRASE_WORDLIST.length, getRandomBytes);
            if (resolved.uniqueWords && usedIndices.has(idx)) continue;
            usedIndices.add(idx);
            chosen.push(PASSPHRASE_WORDLIST[idx]);
        }

        const randomUpperSlot =
            resolved.caseMode === "random-upper" ? nextUnbiasedInt(resolved.wordCount, getRandomBytes) : -1;

        const formattedWords = chosen.map((word, idx) =>
            applyWordCase(word, idx, resolved.caseMode, randomUpperSlot),
        );

        if (resolved.includeNumber) {
            const numSlot = nextUnbiasedInt(resolved.wordCount, getRandomBytes);
            const digits = String(nextUnbiasedInt(100, getRandomBytes)).padStart(2, "0");
            formattedWords[numSlot] = `${formattedWords[numSlot]}${digits}`;
        }

        if (resolved.includeSymbol) {
            const symSlot = nextUnbiasedInt(resolved.wordCount, getRandomBytes);
            const sym = PASSPHRASE_SYMBOLS[nextUnbiasedInt(PASSPHRASE_SYMBOLS.length, getRandomBytes)];
            formattedWords[symSlot] = `${formattedWords[symSlot]}${sym}`;
        }

        const value = formattedWords.join(resolved.separator);
        passphrases.push({
            index: i + 1,
            value,
            words: formattedWords,
            charLength: value.length,
            entropyBits,
        });
    }

    return {
        options: resolved,
        passphrases,
        wordlistSize: PASSPHRASE_WORDLIST.length,
        entropyBits,
        strength: describePassphraseStrength(entropyBits),
    };
}

export function formatPassphrasesReport(result: PassphraseGenerationResult): string {
    return result.passphrases.map((p) => p.value).join("\n");
}

function escapeCsvCell(value: string): string {
    return `"${value.replace(/"/g, '""')}"`;
}

export function formatPassphrasesCsv(result: PassphraseGenerationResult): string {
    const header = "index,passphrase,word_count,char_length,entropy_bits";
    const rows = result.passphrases.map(
        (p) => `${p.index},${escapeCsvCell(p.value)},${p.words.length},${p.charLength},${p.entropyBits}`,
    );
    return [header, ...rows].join("\n");
}

export function formatPassphrasesJson(result: PassphraseGenerationResult): string {
    return JSON.stringify(
        {
            wordlistSize: result.wordlistSize,
            wordCount: result.options.wordCount,
            separator: result.options.separator,
            caseMode: result.options.caseMode,
            uniqueWords: result.options.uniqueWords,
            includeNumber: result.options.includeNumber,
            includeSymbol: result.options.includeSymbol,
            entropyBits: result.entropyBits,
            strength: result.strength.label,
            offlineCrackEstimate: result.strength.offlineCrackLabel,
            count: result.passphrases.length,
            passphrases: result.passphrases,
        },
        null,
        2,
    );
}

export function parsePassphraseOptionsFromFields(fields: Record<string, string> = {}): PassphraseOptions {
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

    return {
        wordCount: parseIntOpt("wordCount", "word count"),
        separator: (fields.separator !== undefined ? fields.separator : "-") as PassphraseSeparator,
        caseMode: (fields.caseMode?.trim() || "title") as PassphraseCaseMode,
        uniqueWords: parseBool("uniqueWords", false),
        includeNumber: parseBool("includeNumber", false),
        includeSymbol: parseBool("includeSymbol", false),
        count: parseIntOpt("count", "count"),
    };
}
