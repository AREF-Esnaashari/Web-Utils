/**
 * DOM-free find and replace.
 *
 * Plain mode matches the find text literally (every character, including
 * backslashes) and inserts the replacement literally. Regex mode uses a
 * JavaScript regular expression and supports $1, $<name>, $& and $$ in the
 * replacement.
 */

export interface FindAndReplaceOptions {
    caseSensitive?: boolean;
    replaceAll?: boolean;
    /** Only match whole words (no letter, digit or _ directly before or after). */
    wholeWord?: boolean;
    /** Treat the find text as a regular expression. */
    useRegex?: boolean;
}

export interface FindAndReplaceResult {
    text: string;
    count: number;
    error?: string;
}

export const EMPTY_FIND_ERROR = "Find string cannot be empty";

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Builds the search pattern, or returns an error message. */
export function buildPattern(find: string, options: FindAndReplaceOptions = {}): RegExp | string {
    if (find === "") return EMPTY_FIND_ERROR;
    const source = options.useRegex ? find : escapeRegex(find);
    const wrapped = options.wholeWord ? `(?<![\\p{L}\\p{N}_])(?:${source})(?![\\p{L}\\p{N}_])` : source;
    const flags = `g${options.caseSensitive === false ? "i" : ""}u`;
    try {
        return new RegExp(wrapped, flags);
    } catch (caught) {
        const detail = caught instanceof Error ? caught.message.replace(/^Invalid regular expression: /, "") : "";
        return `Invalid regular expression${detail ? `: ${detail}` : ""}`;
    }
}

function expandReplacement(replace: string, args: unknown[]): string {
    const match = args[0] as string;
    const last = args[args.length - 1];
    const hasGroups = typeof last === "object" && last !== null;
    const groups = (hasGroups ? last : {}) as Record<string, string | undefined>;
    const captures = args.slice(1, hasGroups ? -3 : -2) as (string | undefined)[];
    return replace.replace(/\$(\$|&|\d{1,2}|<([^>]+)>)/g, (token, key: string, name?: string) => {
        if (key === "$") return "$";
        if (key === "&") return match;
        if (name !== undefined) return groups[name] ?? "";
        const index = Number(key);
        return index >= 1 && index <= captures.length ? captures[index - 1] ?? "" : token;
    });
}

export function findAndReplace(text: string, find: string, replace: string, options: FindAndReplaceOptions = {}): FindAndReplaceResult {
    const pattern = buildPattern(find, options);
    if (typeof pattern === "string") return { text, count: 0, error: pattern };
    const replaceAll = options.replaceAll ?? true;
    let count = 0;
    const output = text.replace(pattern, (...args: unknown[]) => {
        if (!replaceAll && count > 0) return args[0] as string;
        count += 1;
        return options.useRegex ? expandReplacement(replace, args) : replace;
    });
    return { text: output, count };
}

/** Counts matches without replacing, or returns an error message. */
export function countMatches(text: string, find: string, options: FindAndReplaceOptions = {}): number | string {
    const pattern = buildPattern(find, options);
    if (typeof pattern === "string") return pattern;
    return [...text.matchAll(pattern)].length;
}
