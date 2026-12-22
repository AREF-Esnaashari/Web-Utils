/**
 * DOM-free URL extraction used by /extract-urls. Finds http(s) and ftp links
 * (and optionally bare "www." links), trims punctuation that ends a sentence,
 * and validates every match with the URL parser.
 */
import { finalizeList, requireText, type ExtractListOptions, type ExtractListResult } from "@/lib/text-extract";

export interface ExtractUrlsOptions extends ExtractListOptions {
    /** Also match links that start with "www." and have no scheme. Default true. */
    www: boolean;
    /** Remove "?query" and "#fragment" parts. Default false. */
    stripQuery: boolean;
    /** Output only the host name (e.g. example.com). Default false. */
    hostsOnly: boolean;
}

const URL_PATTERN = /(?:\b(?:https?|ftp):\/\/|(?<![\w.@/-])www\.)[^\s<>"'`{}|\\^]+/gi;
const TRAILING = /[.,;:!?'"*_~]+$/;
const PAIRS: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

/** Trim sentence punctuation and closing brackets that were not opened inside the URL. */
export function trimUrlEnd(raw: string): string {
    let url = raw;
    for (;;) {
        const before = url;
        url = url.replace(TRAILING, "");
        const last = url.at(-1);
        if (last && PAIRS[last]) {
            const open = PAIRS[last];
            const opens = url.split(open).length - 1;
            const closes = url.split(last).length - 1;
            if (closes > opens) url = url.slice(0, -1);
        }
        if (url === before) return url;
    }
}

function parse(candidate: string): URL | null {
    const withScheme = /^www\./i.test(candidate) ? `https://${candidate}` : candidate;
    try {
        const url = new URL(withScheme);
        const host = url.hostname;
        const dotted = /^[^.]+(?:\.[^.]+)+$/.test(host);
        if (!host || (!dotted && host !== "localhost")) return null;
        return url;
    } catch {
        return null;
    }
}

/** Raw URL matches in input order, after trimming and validation. */
export function findUrls(text: string, options: Partial<ExtractUrlsOptions> = {}): string[] {
    const www = options.www ?? true;
    const out: string[] = [];
    for (const match of text.matchAll(URL_PATTERN)) {
        const candidate = trimUrlEnd(match[0]);
        if (!www && /^www\./i.test(candidate)) continue;
        const url = parse(candidate);
        if (!url) continue;
        if (options.hostsOnly) {
            out.push(url.hostname.toLowerCase());
        } else if (options.stripQuery) {
            out.push(candidate.replace(/[?#].*$/, ""));
        } else {
            out.push(candidate);
        }
    }
    return out;
}

/** Extract URLs from text. Throws on empty input or unknown list options. */
export function extractUrlsFromText(text: string, options: Partial<ExtractUrlsOptions> = {}): ExtractListResult {
    requireText(text, "links");
    return finalizeList(findUrls(text, options), options, {
        // Scheme and host are case-insensitive; the path is not.
        key: (item) => item.replace(/^[a-z]+:\/\/[^/?#]+|^www\.[^/?#]+/i, (head) => head.toLowerCase()),
    });
}
