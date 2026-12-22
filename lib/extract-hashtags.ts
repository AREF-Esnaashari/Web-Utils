/**
 * DOM-free hashtag extraction used by /extract-hashtags. Matches #tags in any
 * script (#café, #東京, #web_dev), requires at least one non-digit so "#1"
 * or issue numbers are skipped, and ignores "#" inside URLs and HTML entities.
 */
import { finalizeList, requireText, type ExtractListOptions, type ExtractListResult } from "@/lib/text-extract";

export interface ExtractHashtagsOptions extends ExtractListOptions {
    /** Keep the "#" in the output. Default true. */
    includeSymbol: boolean;
    /** Lowercase every tag. Default false. */
    lowercase: boolean;
}

export const MAX_HASHTAG_LENGTH = 100;

const HASHTAG_PATTERN = /(?<![\p{L}\p{N}\p{M}_&#\/])[#\uFF03]([\p{L}\p{N}\p{M}_]+)/gu;

/** Raw tags in input order, without the "#". */
export function findHashtags(text: string): string[] {
    const out: string[] = [];
    for (const match of text.matchAll(HASHTAG_PATTERN)) {
        const tag = match[1] ?? "";
        if (/^[\p{N}_]+$/u.test(tag) || tag.length > MAX_HASHTAG_LENGTH) continue;
        out.push(tag);
    }
    return out;
}

/** Extract hashtags from text. Duplicates are compared case-insensitively. */
export function extractHashtagsFromText(text: string, options: Partial<ExtractHashtagsOptions> = {}): ExtractListResult {
    requireText(text, "hashtags");
    const symbol = options.includeSymbol ?? true;
    const found = findHashtags(text).map((tag) => {
        const cased = options.lowercase ? tag.toLocaleLowerCase() : tag;
        return symbol ? `#${cased}` : cased;
    });
    return finalizeList(found, options, {
        key: (item) => item.replace(/^#/, "").toLocaleLowerCase(),
        compare: (left, right) => left.replace(/^#/, "").localeCompare(right.replace(/^#/, ""), undefined, { sensitivity: "base" }),
    });
}
