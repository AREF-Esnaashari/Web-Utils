/**
 * DOM-free @mention extraction used by /extract-mentions. Matches social
 * handles such as @jane_doe or @web.utils, and ignores email addresses
 * (name@example.com) because an @ inside a word is not a mention.
 */
import { finalizeList, requireText, type ExtractListOptions, type ExtractListResult } from "@/lib/text-extract";

export interface ExtractMentionsOptions extends ExtractListOptions {
    /** Keep the "@" in the output. Default true. */
    includeSymbol: boolean;
    /** Lowercase every handle. Default false. */
    lowercase: boolean;
}

/** Longest handle accepted; longer runs are not real usernames. */
export const MAX_MENTION_LENGTH = 50;

const MENTION_PATTERN = /(?<![\p{L}\p{N}_@.\/:+-])@([A-Za-z0-9_](?:[A-Za-z0-9_.]*[A-Za-z0-9_])?)(?![A-Za-z0-9_@])/gu;

/** Raw mentions in input order, without the "@". */
export function findMentions(text: string): string[] {
    const out: string[] = [];
    for (const match of text.matchAll(MENTION_PATTERN)) {
        const handle = match[1] ?? "";
        if (handle.length > MAX_MENTION_LENGTH || handle.includes("..")) continue;
        out.push(handle);
    }
    return out;
}

/** Extract @mentions from text. Duplicates are compared case-insensitively. */
export function extractMentionsFromText(text: string, options: Partial<ExtractMentionsOptions> = {}): ExtractListResult {
    requireText(text, "mentions");
    const symbol = options.includeSymbol ?? true;
    const found = findMentions(text).map((handle) => {
        const cased = options.lowercase ? handle.toLowerCase() : handle;
        return symbol ? `@${cased}` : cased;
    });
    return finalizeList(found, options, {
        key: (item) => item.replace(/^@/, "").toLowerCase(),
        compare: (left, right) => left.replace(/^@/, "").localeCompare(right.replace(/^@/, ""), undefined, { sensitivity: "base" }),
    });
}
