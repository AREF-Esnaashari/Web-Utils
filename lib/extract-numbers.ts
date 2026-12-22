/**
 * DOM-free number extraction used by /extract-numbers. Finds integers,
 * decimals, negatives, numbers with thousands separators (1,234.5) and
 * scientific notation (6.02e23), and reports their sum, minimum, maximum
 * and average.
 */
import { finalizeList, requireText, type ExtractListOptions, type ExtractListResult } from "@/lib/text-extract";

export interface ExtractNumbersOptions extends ExtractListOptions {
    /** Read "1,234" as one number. When off, commas separate numbers. Default true. */
    thousands: boolean;
    /** Keep a leading minus sign. Default true. */
    negatives: boolean;
    /** Keep only whole numbers. Default false. */
    integersOnly: boolean;
    /** Output numbers as written instead of normalized (1,000 → 1000). Default false. */
    keepFormat: boolean;
}

export interface NumberStats {
    count: number;
    sum: number;
    min: number;
    max: number;
    average: number;
}

function pattern(thousands: boolean): RegExp {
    const int = thousands ? String.raw`\d{1,3}(?:,\d{3})+(?!\d)|\d+` : String.raw`\d+`;
    return new RegExp(
        String.raw`(?:(?<![\p{L}\p{N}_)])[-+\u2212])?(?<![\p{N}_.])(?:(?:${int})(?:\.\d+)?|(?<![\p{N}])\.\d+)(?:[eE][-+]?\d+)?`,
        "gu",
    );
}

/** Parse one extracted token ("1,234.5", "−3", "2e3") into a number. */
export function toNumber(token: string): number {
    return Number(token.replace(/,/g, "").replace(/\u2212/g, "-"));
}

/** Raw number tokens in input order. */
export function findNumbers(text: string, options: Partial<ExtractNumbersOptions> = {}): string[] {
    const thousands = options.thousands ?? true;
    const negatives = options.negatives ?? true;
    const out: string[] = [];
    for (const match of text.matchAll(pattern(thousands))) {
        let token = match[0];
        if (!negatives) token = token.replace(/^[-\u2212]/, "");
        if (token.startsWith("+")) token = token.slice(1);
        const value = toNumber(token);
        if (!Number.isFinite(value)) continue;
        if (options.integersOnly && !Number.isInteger(value)) continue;
        out.push(options.keepFormat ? token.replace(/\u2212/g, "-") : String(value));
    }
    return out;
}

export function numberStats(items: readonly string[]): NumberStats | null {
    if (items.length === 0) return null;
    const values = items.map(toNumber);
    const sum = values.reduce((total, value) => total + value, 0);
    return {
        count: values.length,
        sum,
        min: Math.min(...values),
        max: Math.max(...values),
        average: sum / values.length,
    };
}

/** Extract numbers from text. Duplicates are compared by value; asc/desc sort numerically. */
export function extractNumbersFromText(text: string, options: Partial<ExtractNumbersOptions> = {}): ExtractListResult {
    requireText(text, "numbers");
    return finalizeList(findNumbers(text, options), options, {
        key: (item) => String(toNumber(item)),
        compare: (left, right) => toNumber(left) - toNumber(right),
    });
}
