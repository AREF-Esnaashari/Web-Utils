/**
 * Pure line-based text transforms used by the line tools (sort, shuffle,
 * dedupe, trim, number, prefix/suffix...). No DOM or React here.
 */

export function splitLines(text: string): string[] {
    if (text === "") return [];
    return text.split(/\r\n|\r|\n/);
}

export function joinLines(lines: string[]): string {
    return lines.join("\n");
}

export type SortMode = "alphabetical" | "natural" | "numeric" | "length";

export interface SortOptions {
    mode?: SortMode;
    caseSensitive?: boolean;
    descending?: boolean;
    ignoreEmpty?: boolean;
}

function leadingNumber(line: string): number {
    const match = line.trim().match(/^[-+]?(?:\d+(?:[.,]\d+)*|\.\d+)(?:e[-+]?\d+)?/i);
    if (!match) return Number.NaN;
    return Number(match[0].replace(/,/g, ""));
}

export function sortLines(text: string, options: SortOptions = {}): string {
    const { mode = "alphabetical", caseSensitive = false, descending = false, ignoreEmpty = false } = options;
    let lines = splitLines(text);
    if (ignoreEmpty) lines = lines.filter((line) => line.trim() !== "");
    const collator = new Intl.Collator(undefined, {
        sensitivity: caseSensitive ? "variant" : "base",
        numeric: mode === "natural",
        caseFirst: caseSensitive ? "upper" : "false",
    });
    const textCompare = (a: string, b: string) => collator.compare(a, b) || (a < b ? -1 : a > b ? 1 : 0);
    const compare = (a: string, b: string): number => {
        if (mode === "length") return [...a].length - [...b].length || textCompare(a, b);
        if (mode === "numeric") {
            const na = leadingNumber(a);
            const nb = leadingNumber(b);
            const aNaN = Number.isNaN(na);
            const bNaN = Number.isNaN(nb);
            // Lines without a number always go last, whatever the direction.
            if (aNaN || bNaN) return aNaN && bNaN ? textCompare(a, b) : aNaN ? 1 : -1;
            return na - nb || textCompare(a, b);
        }
        return textCompare(a, b);
    };
    const sorted = lines
        .map((line, index) => ({ line, index }))
        .sort((x, y) => {
            const base = compare(x.line, y.line);
            if (mode === "numeric" && (Number.isNaN(leadingNumber(x.line)) || Number.isNaN(leadingNumber(y.line)))) {
                return base || x.index - y.index;
            }
            return (descending ? -base : base) || x.index - y.index;
        })
        .map((entry) => entry.line);
    return joinLines(sorted);
}

/** Small seedable PRNG (mulberry32) so shuffles can be reproduced and tested. */
export function seededRandom(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function shuffleLines(
    text: string,
    options: { ignoreEmpty?: boolean; random?: () => number } = {},
): string {
    const { ignoreEmpty = false, random = Math.random } = options;
    let lines = splitLines(text);
    if (ignoreEmpty) lines = lines.filter((line) => line.trim() !== "");
    for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
    }
    return joinLines(lines);
}

export function reverseLines(text: string, options: { reverseCharacters?: boolean } = {}): string {
    const lines = splitLines(text).reverse();
    if (options.reverseCharacters) return joinLines(lines.map((line) => [...line].reverse().join("")));
    return joinLines(lines);
}

export interface DedupeOptions {
    caseSensitive?: boolean;
    trim?: boolean;
    keepEmpty?: boolean;
    keep?: "first" | "last";
}

export interface DedupeResult {
    text: string;
    removed: number;
}

export function removeDuplicateLines(text: string, options: DedupeOptions = {}): DedupeResult {
    const { caseSensitive = true, trim = true, keepEmpty = false, keep = "first" } = options;
    const lines = splitLines(text);
    const keyOf = (line: string) => {
        const base = trim ? line.trim() : line;
        return caseSensitive ? base : base.toLowerCase();
    };
    const ordered = keep === "last" ? [...lines].reverse() : lines;
    const seen = new Set<string>();
    const out: string[] = [];
    for (const line of ordered) {
        const key = keyOf(line);
        if (keepEmpty && line.trim() === "") {
            out.push(line);
            continue;
        }
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(line);
    }
    if (keep === "last") out.reverse();
    return { text: joinLines(out), removed: lines.length - out.length };
}

export function removeEmptyLines(
    text: string,
    options: { whitespaceOnly?: boolean; collapse?: boolean } = {},
): DedupeResult {
    const { whitespaceOnly = true, collapse = false } = options;
    const lines = splitLines(text);
    const isEmpty = (line: string) => (whitespaceOnly ? line.trim() === "" : line === "");
    let out: string[];
    if (collapse) {
        out = [];
        for (const line of lines) {
            if (isEmpty(line) && (out.length === 0 || isEmpty(out[out.length - 1]))) continue;
            out.push(isEmpty(line) ? "" : line);
        }
        while (out.length && isEmpty(out[out.length - 1])) out.pop();
    } else {
        out = lines.filter((line) => !isEmpty(line));
    }
    return { text: joinLines(out), removed: lines.length - out.length };
}

export type TrimMode = "both" | "start" | "end";

export function trimWhitespace(text: string, options: { mode?: TrimMode; trimDocument?: boolean } = {}): string {
    const { mode = "both", trimDocument = false } = options;
    const trimLine = (line: string) =>
        mode === "start" ? line.replace(/^\s+/, "") : mode === "end" ? line.replace(/\s+$/, "") : line.trim();
    let lines = splitLines(text).map(trimLine);
    if (trimDocument) {
        while (lines.length && lines[0] === "") lines = lines.slice(1);
        while (lines.length && lines[lines.length - 1] === "") lines = lines.slice(0, -1);
    }
    return joinLines(lines);
}

export function removeExtraSpaces(
    text: string,
    options: { tabs?: boolean; trimLines?: boolean; spaceAfterPunctuation?: boolean } = {},
): string {
    const { tabs = true, trimLines = true, spaceAfterPunctuation = false } = options;
    const runs = tabs ? /[ \t\u00a0]{2,}|\t/g : / {2,}/g;
    return joinLines(
        splitLines(text).map((line) => {
            let out = line.replace(runs, " ");
            if (spaceAfterPunctuation) out = out.replace(/ +([,.;:!?])/g, "$1");
            return trimLines ? out.trim() : out;
        }),
    );
}

export interface LineNumberOptions {
    start?: number;
    step?: number;
    separator?: string;
    pad?: boolean;
    skipEmpty?: boolean;
}

export function addLineNumbers(text: string, options: LineNumberOptions = {}): string {
    const { start = 1, step = 1, separator = ". ", pad = false, skipEmpty = false } = options;
    if (!Number.isFinite(start) || !Number.isFinite(step)) throw new Error("Start and step must be numbers.");
    const lines = splitLines(text);
    const numbered = skipEmpty ? lines.filter((line) => line.trim() !== "").length : lines.length;
    const last = start + Math.max(0, numbered - 1) * step;
    const width = pad ? Math.max(String(start).length, String(last).length) : 0;
    let n = start;
    return joinLines(
        lines.map((line) => {
            if (skipEmpty && line.trim() === "") return line;
            const label = String(n).padStart(width, " ");
            n += step;
            return `${label}${separator}${line}`;
        }),
    );
}

export function addPrefixSuffix(
    text: string,
    options: { prefix?: string; suffix?: string; skipEmpty?: boolean } = {},
): string {
    const { prefix = "", suffix = "", skipEmpty = false } = options;
    return joinLines(
        splitLines(text).map((line) => (skipEmpty && line.trim() === "" ? line : `${prefix}${line}${suffix}`)),
    );
}
