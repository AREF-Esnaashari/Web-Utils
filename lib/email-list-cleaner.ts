/** Reusable, DOM-free email list cleaning. */

export interface EmailListCleanerOptions {
    /** Lowercase the local part as well as the domain. Domains are always lowercased. Default true. */
    lowercase?: boolean;
    /** Drop addresses that repeat an earlier address, ignoring case. Default true. */
    removeDuplicates?: boolean;
    /** Drop shared inboxes such as info@, support@ or noreply@. Default false. */
    removeRoleAddresses?: boolean;
    /** Sort the cleaned addresses A to Z. Default false. */
    sort?: boolean;
}

export interface EmailListCleanerResult {
    /** Cleaned addresses, one per entry, in input order unless sorting is enabled. */
    emails: string[];
    /** Entries that look like an address but are not valid. */
    invalid: string[];
    /** Number of valid addresses dropped as duplicates. */
    duplicatesRemoved: number;
    /** Number of valid addresses dropped as role accounts. */
    roleRemoved: number;
    /** Number of valid addresses found before filtering. */
    totalFound: number;
}

const LOCAL_PART = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const DOMAIN_LABEL = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
const TOP_LEVEL_DOMAIN = /^(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{2,59})$/;
const TOKEN_SPLIT = /[\s,;<>()[\]"]+/;

export const ROLE_ADDRESSES = new Set([
    "abuse",
    "accounts",
    "admin",
    "billing",
    "careers",
    "contact",
    "devnull",
    "feedback",
    "hello",
    "help",
    "hr",
    "info",
    "jobs",
    "legal",
    "mailer-daemon",
    "marketing",
    "no-reply",
    "noreply",
    "office",
    "postmaster",
    "press",
    "privacy",
    "sales",
    "security",
    "support",
    "team",
    "unsubscribe",
    "webmaster",
]);

/** True when the text is a single, deliverable-looking address. */
export function isValidEmail(email: string): boolean {
    const value = email.trim();
    if (!value || /\s/.test(value) || value.length > 254) return false;
    const at = value.lastIndexOf("@");
    if (at <= 0 || at !== value.indexOf("@")) return false;
    const local = value.slice(0, at);
    const domain = value.slice(at + 1);
    if (local.length > 64 || !LOCAL_PART.test(local)) return false;
    if (!domain || domain.length > 253) return false;
    const labels = domain.split(".");
    if (labels.length < 2) return false;
    if (!labels.every((label) => DOMAIN_LABEL.test(label))) return false;
    return TOP_LEVEL_DOMAIN.test(labels[labels.length - 1]);
}

function stripWrapping(token: string): string {
    return token
        .replace(/^mailto:/i, "")
        .replace(/^[.:!?{}]+/, "")
        .replace(/[.:!?{}]+$/, "");
}

/**
 * Split pasted text into address candidates. Keeps the order and reports
 * entries that contain an @ but are not valid addresses.
 */
export function extractEmailEntries(text: string): { valid: string[]; invalid: string[] } {
    const valid: string[] = [];
    const invalid: string[] = [];
    for (const token of text.split(TOKEN_SPLIT)) {
        const candidate = stripWrapping(token);
        if (!candidate.includes("@")) continue;
        if (isValidEmail(candidate)) valid.push(candidate);
        else invalid.push(candidate);
    }
    return { valid, invalid };
}

/** Lowercase the domain, and optionally the local part, of a valid address. */
export function normalizeEmail(email: string, lowercaseLocal = true): string {
    const at = email.lastIndexOf("@");
    const local = email.slice(0, at);
    const domain = email.slice(at + 1).toLowerCase();
    return `${lowercaseLocal ? local.toLowerCase() : local}@${domain}`;
}

/**
 * Extract every email address from pasted text and clean the list.
 * Invalid entries never reach the output; they are returned separately.
 */
export function cleanEmailList(text: string, options: EmailListCleanerOptions = {}): EmailListCleanerResult {
    const {
        lowercase = true,
        removeDuplicates = true,
        removeRoleAddresses = false,
        sort = false,
    } = options;
    const { valid, invalid } = extractEmailEntries(text);
    const seen = new Set<string>();
    const emails: string[] = [];
    let duplicatesRemoved = 0;
    let roleRemoved = 0;
    for (const entry of valid) {
        const normalized = normalizeEmail(entry, lowercase);
        const key = normalized.toLowerCase();
        if (removeDuplicates && seen.has(key)) {
            duplicatesRemoved += 1;
            continue;
        }
        seen.add(key);
        if (removeRoleAddresses && ROLE_ADDRESSES.has(key.slice(0, key.indexOf("@")))) {
            roleRemoved += 1;
            continue;
        }
        emails.push(normalized);
    }
    if (sort) emails.sort((left, right) => left.localeCompare(right));
    return { emails, invalid, duplicatesRemoved, roleRemoved, totalFound: valid.length };
}
