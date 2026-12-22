/**
 * Unicode-aware text case conversion. Pure, DOM-free.
 *
 * Prose modes (upper, lower, title, sentence) keep the original spacing and
 * punctuation. Identifier modes (camel, pascal, snake, kebab, constant, dot,
 * path) split each line into words and join them with the mode's separator;
 * line breaks are kept so a list of names converts one per line.
 */

export const CASE_MODES = [
    "upper",
    "lower",
    "title",
    "sentence",
    "camel",
    "pascal",
    "snake",
    "kebab",
    "constant",
    "dot",
    "path",
] as const;

export type CaseMode = (typeof CASE_MODES)[number];

export interface CaseOptions {
    /** Remove accents and diacritics (é → e) in identifier modes. Default false. */
    stripAccents?: boolean;
    /** Title and sentence case: keep words that are already ALL CAPS or mixed case (NASA, iPhone). Default true. */
    preserveAcronyms?: boolean;
    /** Locale for upper/lower mapping, e.g. "tr" for dotted/dotless i. Default: locale-independent. */
    locale?: string;
}

export const IDENTIFIER_MODES: readonly CaseMode[] = ["camel", "pascal", "snake", "kebab", "constant", "dot", "path"];

export function isIdentifierMode(mode: CaseMode): boolean {
    return IDENTIFIER_MODES.includes(mode);
}

const SEPARATORS: Partial<Record<CaseMode, string>> = {
    snake: "_",
    kebab: "-",
    constant: "_",
    dot: ".",
    path: "/",
};

const MINOR_WORDS = new Set([
    "a", "an", "and", "as", "at", "but", "by", "en", "for", "if", "in", "nor", "of", "on", "or", "per", "the", "to", "v", "vs", "via",
]);

function upper(text: string, locale?: string): string {
    return locale ? text.toLocaleUpperCase(locale) : text.toUpperCase();
}

function lower(text: string, locale?: string): string {
    return locale ? text.toLocaleLowerCase(locale) : text.toLowerCase();
}

function capitalize(word: string, locale?: string): string {
    const chars = [...word];
    if (chars.length === 0) return word;
    return upper(chars[0], locale) + lower(chars.slice(1).join(""), locale);
}

/** True for words that should keep their capitals: ALL CAPS (2+ letters) or internal capitals (iPhone, McDonald). */
function hasIntentionalCaps(word: string): boolean {
    const letters = word.replace(/[^\p{L}]/gu, "");
    if ([...letters].length >= 2 && letters === letters.toUpperCase() && letters !== letters.toLowerCase()) return true;
    return /^\p{L}+$/u.test(letters) && /\p{Ll}/u.test(letters) && /.\p{Lu}/u.test(letters);
}

function removeAccents(text: string): string {
    return text.normalize("NFD").replace(/\p{M}+/gu, "").normalize("NFC");
}

/**
 * Split text into words for identifier cases. Boundaries: any run of
 * characters that are not letters, marks or digits; lower or digit followed by
 * upper (fooBar, item2Name); an acronym followed by a capitalised word
 * (XMLHttp → XML Http). Digits stay attached to adjacent letters (utf8, 3d).
 * Apostrophes inside words are dropped (don't → dont).
 */
export function splitWords(text: string): string[] {
    return text
        .replace(/(\p{L})['’](\p{L})/gu, "$1$2")
        .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
        .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
        .split(/[^\p{L}\p{M}\p{N}]+/u)
        .filter(Boolean);
}

function toIdentifier(line: string, mode: CaseMode, options: CaseOptions): string {
    const source = options.stripAccents ? removeAccents(line) : line;
    const words = splitWords(source);
    const { locale } = options;
    switch (mode) {
        case "camel":
            return words.map((w, i) => (i === 0 ? lower(w, locale) : capitalize(w, locale))).join("");
        case "pascal":
            return words.map((w) => capitalize(w, locale)).join("");
        case "constant":
            return words.map((w) => upper(w, locale)).join(SEPARATORS.constant);
        default:
            return words.map((w) => lower(w, locale)).join(SEPARATORS[mode] ?? "");
    }
}

/** Shouted input (no lowercase letters at all) is never treated as acronyms. */
function shouldPreserve(text: string, options: CaseOptions): boolean {
    return (options.preserveAcronyms ?? true) && /\p{Ll}/u.test(text);
}

function titleCase(text: string, options: CaseOptions): string {
    const preserve = shouldPreserve(text, options);
    const { locale } = options;
    return text
        .split(/(\r?\n)/)
        .map((line) => {
            const tokens = line.split(/(\s+)/);
            const wordIndexes = tokens.map((t, i) => (/\p{L}|\p{N}/u.test(t) ? i : -1)).filter((i) => i >= 0);
            const first = wordIndexes[0];
            const last = wordIndexes[wordIndexes.length - 1];
            let afterColon = false;
            return tokens
                .map((token, i) => {
                    if (!/\p{L}|\p{N}/u.test(token)) return token;
                    const forceCap = i === first || i === last || afterColon;
                    afterColon = /[:.!?—–]["')\]]*$/u.test(token);
                    return token
                        .split(/([-/])/)
                        .map((part, partIndex) => {
                            if (part === "-" || part === "/") return part;
                            const bare = lower(part.replace(/[^\p{L}]/gu, ""), locale);
                            if (preserve && hasIntentionalCaps(part)) return part;
                            if (!forceCap && partIndex === 0 && MINOR_WORDS.has(bare)) return lower(part, locale);
                            // Capitalise the first letter, skipping leading punctuation such as quotes or brackets.
                            return lower(part, locale).replace(/\p{L}/u, (c) => upper(c, locale));
                        })
                        .join("");
                })
                .join("");
        })
        .join("");
}

function sentenceCase(text: string, options: CaseOptions): string {
    const preserve = shouldPreserve(text, options);
    const { locale } = options;
    let startOfSentence = true;
    return text
        .split(/(\s+)/)
        .map((token) => {
            if (/^\s+$/.test(token)) {
                if (/\n/.test(token)) startOfSentence = true;
                return token;
            }
            if (token === "") return token;
            const keep = preserve && hasIntentionalCaps(token);
            let out = keep ? token : lower(token, locale);
            if (!keep && /^i(['’]\p{L}+)?[^\p{L}]*$/u.test(out)) out = "I" + out.slice(1);
            if (startOfSentence && /\p{L}/u.test(out)) {
                out = out.replace(/\p{L}/u, (c) => upper(c, locale));
                startOfSentence = false;
            } else if (startOfSentence && /\p{N}/u.test(out)) {
                startOfSentence = false;
            }
            if (/[.!?…]["')\]]*$/u.test(token)) startOfSentence = true;
            return out;
        })
        .join("");
}

/** Convert text to the given case. Empty input returns an empty string. */
export function convertCase(text: string, mode: CaseMode, options: CaseOptions = {}): string {
    if (!CASE_MODES.includes(mode)) throw new Error(`Unknown case mode: ${String(mode)}`);
    if (text === "") return "";
    switch (mode) {
        case "upper":
            return upper(text, options.locale);
        case "lower":
            return lower(text, options.locale);
        case "title":
            return titleCase(text, options);
        case "sentence":
            return sentenceCase(text, options);
        default:
            return text
                .split(/(\r?\n)/)
                .map((part) => (/^\r?\n$/.test(part) ? part : toIdentifier(part, mode, options)))
                .join("");
    }
}
