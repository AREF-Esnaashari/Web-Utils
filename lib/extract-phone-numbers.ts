/**
 * DOM-free phone number extraction used by /extract-phone-numbers. Matches
 * international (+44 20 7946 0958, 0044...) and national formats
 * ((555) 123-4567, 555.123.4567) with 7 to 15 digits, and skips dates,
 * times and decimals that only look like numbers.
 */
import { finalizeList, requireText, type ExtractListOptions, type ExtractListResult } from "@/lib/text-extract";

export interface ExtractPhoneNumbersOptions extends ExtractListOptions {
    /** Output digits only, keeping a leading "+" (00 becomes +). Default false. */
    normalize: boolean;
    /** Keep only numbers written with a "+" or "00" country prefix. Default false. */
    internationalOnly: boolean;
}

const PHONE_PATTERN = /(?<![\w+.\-/])(?:\+|00)?[ ]?(?:\(\d{1,4}\)|\d)(?:[ .\-]?(?:\(\d{1,4}\)|\d)){5,18}(?:[ ]?(?:x|ext\.?|extension)[ ]?\d{1,5})?(?![\w.\-/]*\d)/gi;
const DATE_LIKE = /^(?:\d{4}[-./]\d{1,2}[-./]\d{1,2}|\d{1,2}[-./]\d{1,2}[-./]\d{2,4})$/;
const DECIMAL_LIKE = /^\d+\.\d+$/;

export function phoneDigits(phone: string): string {
    const main = phone.replace(/\s*(?:x|ext\.?|extension)\s*\d+$/i, "");
    const digits = main.replace(/\D/g, "");
    if (/^\s*\+/.test(main)) return `+${digits}`;
    if (/^\s*00/.test(main)) return `+${digits.slice(2)}`;
    return digits;
}

/** Raw phone matches in input order. */
export function findPhoneNumbers(text: string, options: Partial<ExtractPhoneNumbersOptions> = {}): string[] {
    const out: string[] = [];
    for (const match of text.matchAll(PHONE_PATTERN)) {
        const raw = match[0].trim();
        const main = raw.replace(/\s*(?:x|ext\.?|extension)\s*\d+$/i, "");
        const count = main.replace(/\D/g, "").length;
        if (count < 7 || count > 15) continue;
        if (DATE_LIKE.test(main) || DECIMAL_LIKE.test(main)) continue;
        const international = /^(?:\+|00)/.test(main);
        if (options.internationalOnly && !international) continue;
        out.push(options.normalize ? phoneDigits(raw) : raw);
    }
    return out;
}

/** Extract phone numbers from text. Duplicates are compared by their digits. */
export function extractPhoneNumbersFromText(
    text: string,
    options: Partial<ExtractPhoneNumbersOptions> = {},
): ExtractListResult {
    requireText(text, "phone numbers");
    return finalizeList(findPhoneNumbers(text, options), options, { key: phoneDigits });
}
