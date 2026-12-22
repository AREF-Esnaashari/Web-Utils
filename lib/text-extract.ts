/**
 * Shared, DOM-free list handling for the text extractors (URLs, phone numbers,
 * numbers, mentions, hashtags). Each extractor finds raw matches; this module
 * dedupes, sorts and joins them the same way for every tool.
 */

export type ExtractSort = "original" | "asc" | "desc" | "frequency";
export type ExtractSeparator = "newline" | "comma" | "semicolon" | "space";

export const EXTRACT_SORTS: readonly ExtractSort[] = ["original", "asc", "desc", "frequency"];
export const EXTRACT_SEPARATORS: readonly ExtractSeparator[] = ["newline", "comma", "semicolon", "space"];

const SEPARATOR_TEXT: Record<ExtractSeparator, string> = {
    newline: "\n",
    comma: ", ",
    semicolon: "; ",
    space: " ",
};

export interface ExtractListOptions {
    /** Drop repeats (compared with the extractor's key). Default true. */
    unique: boolean;
    sort: ExtractSort;
    separator: ExtractSeparator;
}

export const DEFAULT_EXTRACT_LIST_OPTIONS: ExtractListOptions = {
    unique: true,
    sort: "original",
    separator: "newline",
};

export interface ExtractListResult {
    /** Items after dedupe and sorting. */
    items: string[];
    /** How often each output item's key occurred in the input. */
    counts: number[];
    /** Every match found, including repeats. */
    matches: number;
    /** Repeats removed by the unique option. */
    duplicates: number;
    /** `items` joined with the chosen separator. */
    text: string;
}

export interface ExtractListHooks {
    /** Identity used for dedupe and frequency counts. Default: the item itself. */
    key?: (item: string) => string;
    /** Order for asc/desc sorting. Default: locale-aware text order. */
    compare?: (left: string, right: string) => number;
}

/** Reject non-text and blank input with a message that says what to do. */
export function requireText(text: unknown, what: string): string {
    if (typeof text !== "string") throw new Error("The input must be text.");
    if (!text.trim()) throw new Error(`Paste some text to extract ${what} from.`);
    return text;
}

function resolveListOptions(options: Partial<ExtractListOptions>): ExtractListOptions {
    const merged = { ...DEFAULT_EXTRACT_LIST_OPTIONS, ...options };
    if (typeof merged.unique !== "boolean") throw new Error('"unique" must be true or false.');
    if (!EXTRACT_SORTS.includes(merged.sort)) throw new Error(`"sort" must be one of: ${EXTRACT_SORTS.join(", ")}.`);
    if (!EXTRACT_SEPARATORS.includes(merged.separator)) {
        throw new Error(`"separator" must be one of: ${EXTRACT_SEPARATORS.join(", ")}.`);
    }
    return merged;
}

/** Dedupe, sort and join raw matches. */
export function finalizeList(
    found: readonly string[],
    options: Partial<ExtractListOptions> = {},
    hooks: ExtractListHooks = {},
): ExtractListResult {
    const resolved = resolveListOptions(options);
    const key = hooks.key ?? ((item: string) => item);
    const compare = hooks.compare ?? ((left: string, right: string) => left.localeCompare(right));

    const tally = new Map<string, number>();
    for (const item of found) tally.set(key(item), (tally.get(key(item)) ?? 0) + 1);

    let items = [...found];
    if (resolved.unique) {
        const seen = new Set<string>();
        items = items.filter((item) => {
            const k = key(item);
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
        });
    }

    if (resolved.sort === "asc") items.sort(compare);
    else if (resolved.sort === "desc") items.sort((left, right) => compare(right, left));
    else if (resolved.sort === "frequency") {
        // Array.prototype.sort is stable, so ties keep their original order.
        items.sort((left, right) => (tally.get(key(right)) ?? 0) - (tally.get(key(left)) ?? 0));
    }

    return {
        items,
        counts: items.map((item) => tally.get(key(item)) ?? 0),
        matches: found.length,
        duplicates: found.length - items.length,
        text: items.join(SEPARATOR_TEXT[resolved.separator]),
    };
}
