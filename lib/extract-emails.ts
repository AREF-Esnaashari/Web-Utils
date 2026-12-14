/**
 * DOM-free email extraction used by /extract-emails.
 *
 * The matcher is deliberately conservative: it returns ASCII addresses with a
 * dot-atom local part and a dotted domain, so prose such as "user@host" or a
 * version string like "1.2.3" is not reported as an email.
 */

export type ExtractEmailsSort = "original" | "alphabetical" | "domain";
export type ExtractEmailsSeparator = "newline" | "comma" | "semicolon" | "space";

export interface ExtractEmailsOptions {
    /** Drop repeated addresses, compared case-insensitively. Default true. */
    unique: boolean;
    /** Lowercase every address. Default false. */
    lowercase: boolean;
    /** Output order. Default "original". */
    sort: ExtractEmailsSort;
    /** How addresses are joined in `text`. Default "newline". */
    separator: ExtractEmailsSeparator;
}

export interface ExtractEmailsResult {
    /** Addresses after cleanup, dedupe, sorting and casing. */
    emails: string[];
    /** Every valid address found, including repeats. */
    matches: number;
    /** Repeats removed by the unique option. */
    duplicates: number;
    /** `emails` joined with the chosen separator, empty when nothing matched. */
    text: string;
}

export const DEFAULT_EXTRACT_EMAILS_OPTIONS: ExtractEmailsOptions = {
    unique: true,
    lowercase: false,
    sort: "original",
    separator: "newline",
};

export const EXTRACT_EMAILS_SORTS: readonly ExtractEmailsSort[] = ["original", "alphabetical", "domain"];
export const EXTRACT_EMAILS_SEPARATORS: readonly ExtractEmailsSeparator[] = ["newline", "comma", "semicolon", "space"];

const SEPARATOR_TEXT: Record<ExtractEmailsSeparator, string> = {
    newline: "\n",
    comma: ", ",
    semicolon: "; ",
    space: " ",
};

const EMAIL_PATTERN =
    /[A-Z0-9_%+'-]+(?:\.[A-Z0-9_%+'-]+)*@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+(?![A-Z0-9-])/gi;

function isPlausibleEmail(address: string): boolean {
    const at = address.lastIndexOf("@");
    if (at < 1) return false;
    const local = address.slice(0, at);
    const domain = address.slice(at + 1);
    if (local.length > 64 || domain.length > 253) return false;
    if (/^\.|\.$|\.\./.test(local)) return false;
    const labels = domain.split(".");
    const tld = labels[labels.length - 1] ?? "";
    if (tld.length < 2) return false;
    return labels.every((label) => label.length > 0 && label.length <= 63);
}

function resolveOptions(options: Partial<ExtractEmailsOptions>): ExtractEmailsOptions {
    const merged = { ...DEFAULT_EXTRACT_EMAILS_OPTIONS, ...options };
    if (typeof merged.unique !== "boolean") throw new Error('"unique" must be true or false.');
    if (typeof merged.lowercase !== "boolean") throw new Error('"lowercase" must be true or false.');
    if (!EXTRACT_EMAILS_SORTS.includes(merged.sort)) {
        throw new Error(`"sort" must be one of: ${EXTRACT_EMAILS_SORTS.join(", ")}.`);
    }
    if (!EXTRACT_EMAILS_SEPARATORS.includes(merged.separator)) {
        throw new Error(`"separator" must be one of: ${EXTRACT_EMAILS_SEPARATORS.join(", ")}.`);
    }
    return merged;
}

function domainOf(address: string): string {
    return address.slice(address.lastIndexOf("@") + 1).toLowerCase();
}

/** Extracts email addresses from text. Throws on empty input or unknown options. */
export function extractEmailsFromText(text: string, options: Partial<ExtractEmailsOptions> = {}): ExtractEmailsResult {
    if (typeof text !== "string") throw new Error("The input must be text.");
    if (!text.trim()) throw new Error("Paste some text to extract email addresses from.");
    const resolved = resolveOptions(options);

    const found = (text.match(EMAIL_PATTERN) ?? []).filter(isPlausibleEmail);
    let emails = found.map((email) => (resolved.lowercase ? email.toLowerCase() : email));

    if (resolved.unique) {
        const seen = new Set<string>();
        emails = emails.filter((email) => {
            const key = email.toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    }

    if (resolved.sort === "alphabetical") {
        emails.sort((left, right) => left.localeCompare(right));
    } else if (resolved.sort === "domain") {
        emails.sort((left, right) => domainOf(left).localeCompare(domainOf(right)) || left.localeCompare(right));
    }

    return {
        emails,
        matches: found.length,
        duplicates: found.length - emails.length,
        text: emails.join(SEPARATOR_TEXT[resolved.separator]),
    };
}
