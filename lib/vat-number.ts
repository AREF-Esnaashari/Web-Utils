/**
 * Offline VAT number validation: country prefix detection, format checks and
 * the published check-digit algorithms. Nothing is sent over the network, so a
 * passing result means the number is well formed, not that it is registered.
 */

export type ChecksumStatus = "valid" | "invalid" | "not-available";

export interface VatCountry {
    code: string;
    name: string;
    /** Example of the national part, shown as a hint. */
    example: string;
}

export interface VatResult {
    input: string;
    /** Normalized number including the country prefix, e.g. "DE136695976". */
    normalized: string;
    country: VatCountry | null;
    formatValid: boolean;
    checksum: ChecksumStatus;
    valid: boolean;
    message: string;
}

export const VAT_COUNTRIES: readonly VatCountry[] = [
    { code: "AT", name: "Austria", example: "U13585627" },
    { code: "BE", name: "Belgium", example: "0403019261" },
    { code: "BG", name: "Bulgaria", example: "175074752" },
    { code: "CY", name: "Cyprus", example: "10259033P" },
    { code: "CZ", name: "Czechia", example: "25123891" },
    { code: "DE", name: "Germany", example: "136695976" },
    { code: "DK", name: "Denmark", example: "13585628" },
    { code: "EE", name: "Estonia", example: "100931558" },
    { code: "EL", name: "Greece", example: "094259216" },
    { code: "ES", name: "Spain", example: "A13585625" },
    { code: "FI", name: "Finland", example: "20774740" },
    { code: "FR", name: "France", example: "40303265045" },
    { code: "HR", name: "Croatia", example: "33392005961" },
    { code: "HU", name: "Hungary", example: "12892312" },
    { code: "IE", name: "Ireland", example: "6433435F" },
    { code: "IT", name: "Italy", example: "00743110157" },
    { code: "LT", name: "Lithuania", example: "119511515" },
    { code: "LU", name: "Luxembourg", example: "15027442" },
    { code: "LV", name: "Latvia", example: "40003521600" },
    { code: "MT", name: "Malta", example: "11679112" },
    { code: "NL", name: "Netherlands", example: "004495445B01" },
    { code: "PL", name: "Poland", example: "8567346215" },
    { code: "PT", name: "Portugal", example: "501964843" },
    { code: "RO", name: "Romania", example: "18547290" },
    { code: "SE", name: "Sweden", example: "123456789701" },
    { code: "SI", name: "Slovenia", example: "50223054" },
    { code: "SK", name: "Slovakia", example: "2022749619" },
    { code: "XI", name: "Northern Ireland", example: "980780684" },
    { code: "GB", name: "United Kingdom", example: "980780684" },
    { code: "CH", name: "Switzerland", example: "E107787577" },
    { code: "NO", name: "Norway", example: "995525828" },
];

const BY_CODE = new Map(VAT_COUNTRIES.map((c) => [c.code, c]));

const digits = (s: string): number[] => [...s].map((c) => c.charCodeAt(0) - 48);
const weighted = (s: string, weights: readonly number[]): number =>
    digits(s).reduce((sum, d, i) => sum + d * (weights[i] ?? 0), 0);

function luhn(s: string): boolean {
    let sum = 0;
    const ds = digits(s).reverse();
    ds.forEach((d, i) => {
        if (i % 2 === 1) {
            const p = d * 2;
            sum += p > 9 ? p - 9 : p;
        } else sum += d;
    });
    return sum % 10 === 0;
}

/** ISO 7064 MOD 11,10 (Germany, Croatia). */
function mod11_10(s: string): boolean {
    let p = 10;
    for (const d of digits(s.slice(0, -1))) {
        let t = (d + p) % 10;
        if (t === 0) t = 10;
        p = (2 * t) % 11;
    }
    return (11 - p) % 10 === Number(s[s.length - 1]);
}

/** Big-number modulo for digit strings longer than 15 digits. */
function modString(s: string, m: number): number {
    let r = 0;
    for (const c of s) r = (r * 10 + (c.charCodeAt(0) - 48)) % m;
    return r;
}

type Check = (n: string) => ChecksumStatus;
interface Rule { pattern: RegExp; check: Check }

const ok = (b: boolean): ChecksumStatus => (b ? "valid" : "invalid");

function checkEs(n: string): ChecksumStatus {
    const letters = "TRWAGMYFPDXBNJZSQVHLCKE";
    const first = n[0];
    const last = n[8];
    if (/^\d/.test(n)) return ok(letters[Number(n.slice(0, 8)) % 23] === last);
    if ("XYZ".includes(first)) {
        const num = String("XYZ".indexOf(first)) + n.slice(1, 8);
        return ok(letters[Number(num) % 23] === last);
    }
    if ("KLM".includes(first)) return ok(letters[Number(n.slice(1, 8)) % 23] === last);
    const body = digits(n.slice(1, 8));
    let sum = 0;
    body.forEach((d, i) => {
        if (i % 2 === 0) {
            const p = d * 2;
            sum += Math.floor(p / 10) + (p % 10);
        } else sum += d;
    });
    const check = (10 - (sum % 10)) % 10;
    return ok(last === String(check) || last === "JABCDEFGHI"[check]);
}

function checkIe(n: string): ChecksumStatus {
    let s = n;
    if (/^\d[A-Z+*]/.test(s)) s = `0${s.slice(2, 7)}${s[0]}${s.slice(7)}`;
    const alphabet = "WABCDEFGHIJKLMNOPQRSTUV";
    let sum = digits(s.slice(0, 7)).reduce((acc, d, i) => acc + d * (8 - i), 0);
    if (s.length === 9) sum += 9 * alphabet.indexOf(s[8]);
    return ok(alphabet[sum % 23] === s[7]);
}

function checkBg(n: string): ChecksumStatus {
    if (n.length === 9) {
        let r = weighted(n, [1, 2, 3, 4, 5, 6, 7, 8]) % 11;
        if (r === 10) r = (weighted(n, [3, 4, 5, 6, 7, 8, 9, 10]) % 11) % 10;
        return ok(r === Number(n[8]));
    }
    const last = Number(n[9]);
    const person = (weighted(n, [2, 4, 8, 5, 10, 9, 7, 3, 6]) % 11) % 10;
    const foreigner = weighted(n, [21, 19, 17, 13, 11, 9, 7, 3, 1]) % 10;
    const other = 11 - (weighted(n, [4, 3, 2, 7, 6, 5, 4, 3, 2]) % 11);
    const otherOk = other !== 10 && other % 11 === last;
    return ok(person === last || foreigner === last || otherOk);
}

function checkCz(n: string): ChecksumStatus {
    if (n.length === 8) {
        const r = (11 - (weighted(n, [8, 7, 6, 5, 4, 3, 2]) % 11)) % 11;
        return ok((r === 0 ? 1 : r) % 10 === Number(n[7]));
    }
    if (n.length === 10) {
        const mod = modString(n.slice(0, 9), 11);
        return ok(Number(n) % 11 === 0 || (mod === 10 && n[9] === "0"));
    }
    return "not-available";
}

function checkFr(n: string): ChecksumStatus {
    const key = n.slice(0, 2);
    const siren = n.slice(2);
    if (!luhn(siren)) return "invalid";
    if (/^\d\d$/.test(key)) return ok(Number(key) === (12 + 3 * (Number(siren) % 97)) % 97);
    return "not-available";
}

function checkNl(n: string): ChecksumStatus {
    const nine = n.slice(0, 9);
    const elfproef = (weighted(nine, [9, 8, 7, 6, 5, 4, 3, 2]) - Number(nine[8])) % 11 === 0;
    const numeric = `2321${nine}11${n.slice(10)}`; // N=23, L=21, B=11
    return ok(elfproef || modString(numeric, 97) === 1);
}

function checkGb(n: string): ChecksumStatus {
    if (/^GD\d{3}$/.test(n)) return ok(Number(n.slice(2)) < 500);
    if (/^HA\d{3}$/.test(n)) return ok(Number(n.slice(2)) >= 500);
    const nine = n.slice(0, 9);
    const total = weighted(nine, [8, 7, 6, 5, 4, 3, 2]) + Number(nine.slice(7));
    return ok(total % 97 === 0 || (total + 55) % 97 === 0);
}

function elevenMinus(n: string, weights: readonly number[], len: number): ChecksumStatus {
    const r = 11 - (weighted(n, weights) % 11);
    const check = r === 11 ? 0 : r;
    if (check === 10) return "invalid";
    return ok(check === Number(n[len - 1]));
}

const RULES: Record<string, Rule> = {
    AT: {
        pattern: /^U\d{8}$/,
        check: (n) => {
            let sum = 0;
            digits(n.slice(1, 8)).forEach((d, i) => {
                const p = i % 2 === 1 ? d * 2 : d;
                sum += Math.floor(p / 10) + (p % 10);
            });
            return ok((10 - ((sum + 4) % 10)) % 10 === Number(n[8]));
        },
    },
    BE: {
        pattern: /^[01]\d{9}$/,
        check: (n) => ok(97 - (Number(n.slice(0, 8)) % 97) === Number(n.slice(8))),
    },
    BG: { pattern: /^\d{9,10}$/, check: checkBg },
    CY: {
        pattern: /^[0-59]\d{7}[A-Z]$/,
        check: (n) => {
            const table = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21];
            const sum = digits(n.slice(0, 8)).reduce((acc, d, i) => acc + (i % 2 === 0 ? table[d] : d), 0);
            return ok(String.fromCharCode(65 + (sum % 26)) === n[8]);
        },
    },
    CZ: { pattern: /^\d{8,10}$/, check: checkCz },
    DE: { pattern: /^[1-9]\d{8}$/, check: (n) => ok(mod11_10(n)) },
    DK: { pattern: /^[1-9]\d{7}$/, check: (n) => ok(weighted(n, [2, 7, 6, 5, 4, 3, 2, 1]) % 11 === 0) },
    EE: {
        pattern: /^10\d{7}$/,
        check: (n) => ok((10 - (weighted(n, [3, 7, 1, 3, 7, 1, 3, 7]) % 10)) % 10 === Number(n[8])),
    },
    EL: {
        pattern: /^\d{9}$/,
        check: (n) => ok((weighted(n, [256, 128, 64, 32, 16, 8, 4, 2]) % 11) % 10 === Number(n[8])),
    },
    ES: { pattern: /^(?:[A-HJNP-SUVW]\d{7}[0-9A-J]|[KLMXYZ]\d{7}[A-Z]|\d{8}[A-Z])$/, check: checkEs },
    FI: {
        pattern: /^\d{8}$/,
        check: (n) => {
            const r = weighted(n, [7, 9, 10, 5, 8, 4, 2]) % 11;
            if (r === 1) return "invalid";
            return ok((r === 0 ? 0 : 11 - r) === Number(n[7]));
        },
    },
    FR: { pattern: /^[0-9A-HJ-NP-Z]{2}\d{9}$/, check: checkFr },
    HR: { pattern: /^\d{11}$/, check: (n) => ok(mod11_10(n)) },
    HU: { pattern: /^\d{8}$/, check: (n) => ok(weighted(n, [9, 7, 3, 1, 9, 7, 3, 1]) % 10 === 0) },
    IE: { pattern: /^(?:\d{7}[A-W][A-IW]?|\d[A-Z+*]\d{5}[A-W])$/, check: checkIe },
    IT: { pattern: /^\d{11}$/, check: (n) => ok(!/^0{7}/.test(n) && luhn(n)) },
    LT: {
        pattern: /^(?:\d{7}1\d|\d{10}1\d)$/,
        check: (n) => {
            const body = n.slice(0, -1);
            let r = digits(body).reduce((acc, d, i) => acc + (1 + (i % 9)) * d, 0) % 11;
            if (r === 10) r = digits(body).reduce((acc, d, i) => acc + (1 + ((i + 2) % 9)) * d, 0) % 11;
            return ok(r % 10 === Number(n[n.length - 1]));
        },
    },
    LU: { pattern: /^\d{8}$/, check: (n) => ok(Number(n.slice(0, 6)) % 89 === Number(n.slice(6))) },
    LV: {
        pattern: /^\d{11}$/,
        check: (n) => {
            if (Number(n[0]) <= 3) return "not-available";
            return ok(weighted(n, [9, 1, 4, 8, 3, 10, 2, 5, 7, 6, 1]) % 11 === 3);
        },
    },
    MT: { pattern: /^[1-9]\d{7}$/, check: (n) => ok(weighted(n, [3, 4, 6, 7, 8, 9, 10, 1]) % 37 === 0) },
    NL: { pattern: /^\d{9}B\d{2}$/, check: checkNl },
    PL: {
        pattern: /^\d{10}$/,
        check: (n) => ok(weighted(n, [6, 5, 7, 2, 3, 4, 5, 6, 7]) % 11 === Number(n[9])),
    },
    PT: {
        pattern: /^[1-9]\d{8}$/,
        check: (n) => {
            const r = 11 - (weighted(n, [9, 8, 7, 6, 5, 4, 3, 2]) % 11);
            return ok((r >= 10 ? 0 : r) === Number(n[8]));
        },
    },
    RO: {
        pattern: /^[1-9]\d{1,9}$/,
        check: (n) => {
            const body = n.slice(0, -1).padStart(9, "0");
            const r = ((10 * weighted(body, [7, 5, 3, 2, 1, 7, 5, 3, 2])) % 11) % 10;
            return ok(r === Number(n[n.length - 1]));
        },
    },
    SE: { pattern: /^\d{10}01$/, check: (n) => ok(luhn(n.slice(0, 10))) },
    SI: { pattern: /^[1-9]\d{7}$/, check: (n) => elevenMinus(n, [8, 7, 6, 5, 4, 3, 2], 8) },
    SK: {
        pattern: /^[1-9]\d[2-47-9]\d{7}$/,
        check: (n) => ok(modString(n, 11) === 0),
    },
    GB: { pattern: /^(?:\d{9}|\d{12}|GD\d{3}|HA\d{3})$/, check: checkGb },
    XI: { pattern: /^(?:\d{9}|\d{12}|GD\d{3}|HA\d{3})$/, check: checkGb },
    CH: { pattern: /^E\d{9}$/, check: (n) => elevenMinus(n.slice(1), [5, 4, 3, 2, 7, 6, 5, 4], 9) },
    NO: { pattern: /^\d{9}$/, check: (n) => elevenMinus(n, [3, 2, 7, 6, 5, 4, 3, 2], 9) },
};

/** Remove separators and the Swiss/Norwegian VAT suffixes, uppercase the rest. */
export function normalizeVat(input: string): string {
    return input
        .toUpperCase()
        .replace(/[\s.\-/,_]/g, "")
        .replace(/(MWST|TVA|IVA|MVA)$/, "");
}

function splitCountry(normalized: string, fallback?: string): { code: string; national: string } | null {
    const prefix = normalized.slice(0, 2);
    const code = prefix === "GR" ? "EL" : prefix;
    if (/^[A-Z]{2}$/.test(prefix) && BY_CODE.has(code)) return { code, national: normalized.slice(2) };
    if (fallback && BY_CODE.has(fallback)) return { code: fallback, national: normalized };
    return null;
}

export function validateVat(input: string, fallbackCountry?: string): VatResult {
    const normalized = normalizeVat(input);
    const base: VatResult = {
        input,
        normalized,
        country: null,
        formatValid: false,
        checksum: "not-available",
        valid: false,
        message: "",
    };
    if (!normalized) return { ...base, message: "Enter a VAT number, for example DE136695976." };
    const split = splitCountry(normalized, fallbackCountry);
    if (!split) {
        return {
            ...base,
            message: "Start the number with a supported country code (for example DE, FR, GB) or choose a country.",
        };
    }
    const country = BY_CODE.get(split.code) ?? null;
    const rule = RULES[split.code];
    const full = `${split.code}${split.national}`;
    if (!country || !rule) return { ...base, normalized: full, message: "This country is not supported." };
    if (!rule.pattern.test(split.national)) {
        return {
            ...base,
            normalized: full,
            country,
            message: `Wrong format for ${country.name}. Expected something like ${split.code}${country.example}.`,
        };
    }
    const checksum = rule.check(split.national);
    const valid = checksum !== "invalid";
    const message =
        checksum === "valid"
            ? `Format and check digit are valid for ${country.name}.`
            : checksum === "invalid"
              ? `The check digit does not match. Check for a typo in the ${country.name} number.`
              : `Format is valid for ${country.name}; this number type has no public check digit to verify.`;
    return { ...base, normalized: full, country, formatValid: true, checksum, valid, message };
}

/** Validate one number per line, skipping blank lines. */
export function validateVatList(text: string, fallbackCountry?: string): VatResult[] {
    return text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => validateVat(line, fallbackCountry));
}

export function vatResultsToCsv(results: readonly VatResult[]): string {
    const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
    const rows = results.map((r) =>
        [r.input, r.normalized, r.country?.name ?? "", r.formatValid ? "yes" : "no", r.checksum, r.valid ? "valid" : "invalid", r.message]
            .map(esc)
            .join(","),
    );
    return ["input,normalized,country,format_valid,checksum,result,message", ...rows].join("\n");
}
