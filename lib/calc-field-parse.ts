/**
 * Shared, DOM-free helpers for the everyday calculators: field parsing that
 * returns readable errors, number lists, and compact number formatting.
 */
import type { CalcResult } from "@/lib/finance-calc";

export type Fields = Record<string, string>;

export class CalcInputError extends Error {}

export function fail(message: string): never {
    throw new CalcInputError(message);
}

/** Run a calculator body, turning input errors into an error result. */
export function runCalc(fn: () => CalcResult): CalcResult {
    try {
        return fn();
    } catch (error) {
        if (error instanceof CalcInputError) return { ok: false, error: error.message };
        throw error;
    }
}

export interface FieldOptions {
    min?: number;
    max?: number;
    /** Strictly greater than min. */
    exclusiveMin?: boolean;
    /** Return null instead of failing when the field is blank. */
    optional?: boolean;
    integer?: boolean;
}

/** Parse a plain number: allows spaces, thousands commas, a unicode minus and e-notation. */
export function parseNumber(raw: string | undefined): number | null {
    const cleaned = (raw ?? "").replace(/[\s,_]/g, "").replace(/\u2212/g, "-");
    if (cleaned === "") return null;
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : Number.NaN;
}

export function field(fields: Fields, key: string, label: string, opts: FieldOptions & { optional: true }): number | null;
export function field(fields: Fields, key: string, label: string, opts?: FieldOptions): number;
export function field(fields: Fields, key: string, label: string, opts: FieldOptions = {}): number | null {
    const value = parseNumber(fields[key]);
    if (value === null) {
        if (opts.optional) return null;
        fail(`Enter a value for ${label}.`);
    }
    if (Number.isNaN(value)) fail(`${label} must be a number.`);
    if (opts.integer && !Number.isInteger(value)) fail(`${label} must be a whole number.`);
    if (opts.min !== undefined && (opts.exclusiveMin ? value <= opts.min : value < opts.min)) {
        fail(`${label} must be ${opts.exclusiveMin ? "greater than" : "at least"} ${opts.min}.`);
    }
    if (opts.max !== undefined && value > opts.max) fail(`${label} must be at most ${opts.max}.`);
    return value;
}

/** Split a list of numbers separated by commas, semicolons, spaces or new lines. */
export function parseNumberList(raw: string | undefined, label = "the list"): number[] {
    const tokens = (raw ?? "").split(/[\s,;]+/).filter(Boolean);
    if (tokens.length === 0) fail(`Enter at least one number in ${label}.`);
    return tokens.map((token) => {
        const value = Number(token.replace(/\u2212/g, "-"));
        if (!Number.isFinite(value)) fail(`"${token}" is not a number. Separate values with commas, spaces or new lines.`);
        return value;
    });
}

/**
 * Format a number for display: grouped digits with up to `digits` decimals,
 * switching to e-notation for very large or very small magnitudes.
 */
export function fmt(value: number, digits = 4): string {
    if (!Number.isFinite(value)) return String(value);
    const abs = Math.abs(value);
    if (abs !== 0 && (abs < 10 ** -digits || abs >= 1e15)) {
        return value.toExponential(Math.max(digits - 1, 2)).replace(/\.?0+e/, "e");
    }
    const out = value.toLocaleString("en-US", { maximumFractionDigits: digits });
    return out === "-0" ? "0" : out;
}

const SI_PREFIXES: [number, string][] = [
    [1e12, "T"],
    [1e9, "G"],
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
    [1e-12, "p"],
];

/** Format with an SI prefix, e.g. 0.0042 A → "4.2 mA". */
export function fmtSi(value: number, unit: string, significant = 4): string {
    if (value === 0) return `0 ${unit}`;
    const abs = Math.abs(value);
    const [scale, prefix] = SI_PREFIXES.find(([s]) => abs >= s * 0.99995) ?? SI_PREFIXES[SI_PREFIXES.length - 1];
    const scaled = Number((value / scale).toPrecision(significant));
    return `${scaled.toLocaleString("en-US", { maximumFractionDigits: 12 })} ${prefix}${unit}`;
}
