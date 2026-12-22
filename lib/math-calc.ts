/** DOM-free math calculators returning labelled rows (see lib/finance-calc.ts). */
import { parseAmount, type CalcResult, type CalcRow } from "@/lib/finance-calc";

type Fields = Record<string, string>;

function read(fields: Fields, key: string, label: string): number | string {
    const value = parseAmount(fields[key]);
    if (value === null) return `Enter a value for ${label}.`;
    if (Number.isNaN(value)) return `${label} must be a number.`;
    return value;
}

function fmt(value: number, digits = 6): string {
    if (!Number.isFinite(value)) return value > 0 ? "∞" : value < 0 ? "−∞" : "Undefined";
    return Number(value.toPrecision(12)).toLocaleString("en-US", { maximumFractionDigits: digits });
}

function readInt(fields: Fields, key: string, label: string, max = 1e15): bigint | string {
    const raw = (fields[key] ?? "").trim().replace(/[,_\s]/g, "");
    if (raw === "") return `Enter a value for ${label}.`;
    if (!/^-?\d+$/.test(raw)) return `${label} must be a whole number.`;
    const value = BigInt(raw);
    if (value > BigInt(max) || value < -BigInt(max)) return `${label} is too large.`;
    return value;
}

const err = (error: string): CalcResult => ({ ok: false, error });

// ---------------------------------------------------------------- Percentage change

export function calculatePercentageChange(fields: Fields): CalcResult {
    const from = read(fields, "from", "Original value");
    const to = read(fields, "to", "New value");
    if (typeof from === "string") return err(from);
    if (typeof to === "string") return err(to);
    if (from === 0) return err("Original value cannot be 0: a change from zero has no percentage.");
    const change = ((to - from) / Math.abs(from)) * 100;
    const diff = Math.abs(to - from);
    const avg = (Math.abs(from) + Math.abs(to)) / 2;
    return {
        ok: true,
        rows: [
            { label: change >= 0 ? "Increase" : "Decrease", value: `${fmt(Math.abs(change), 4)}%`, primary: true },
            { label: "Change", value: fmt(to - from) },
            { label: "Percentage difference", value: avg === 0 ? "0%" : `${fmt((diff / avg) * 100, 4)}%` },
        ],
    };
}

// ---------------------------------------------------------------- Circle

export const CIRCLE_INPUTS = ["radius", "diameter", "circumference", "area"] as const;

export function calculateCircle(fields: Fields): CalcResult {
    const known = (fields.known ?? "radius") as (typeof CIRCLE_INPUTS)[number];
    if (!CIRCLE_INPUTS.includes(known)) return err("Choose which value you know.");
    const value = read(fields, "value", "Value");
    if (typeof value === "string") return err(value);
    if (value <= 0) return err("Value must be greater than 0.");
    const r =
        known === "radius" ? value : known === "diameter" ? value / 2 : known === "circumference" ? value / (2 * Math.PI) : Math.sqrt(value / Math.PI);
    return {
        ok: true,
        rows: [
            { label: "Radius", value: fmt(r), primary: known !== "radius" },
            { label: "Diameter", value: fmt(2 * r) },
            { label: "Circumference", value: fmt(2 * Math.PI * r) },
            { label: "Area", value: fmt(Math.PI * r * r), primary: known === "radius" },
        ],
    };
}

// ---------------------------------------------------------------- GCD / LCM

export function gcd(a: bigint, b: bigint): bigint {
    let x = a < BigInt(0) ? -a : a;
    let y = b < BigInt(0) ? -b : b;
    while (y !== BigInt(0)) [x, y] = [y, x % y];
    return x;
}

export function calculateGcdLcm(fields: Fields): CalcResult {
    const parts = (fields.numbers ?? "").split(/[\s,;]+/).filter(Boolean);
    if (parts.length < 2) return err("Enter at least two whole numbers, separated by commas or spaces.");
    const nums: bigint[] = [];
    for (const part of parts) {
        const value = readInt({ v: part }, "v", `"${part}"`);
        if (typeof value === "string") return err(value);
        if (value === BigInt(0)) return err("Numbers must not be 0.");
        nums.push(value < BigInt(0) ? -value : value);
    }
    const g = nums.reduce(gcd);
    const l = nums.reduce((acc, n) => (acc / gcd(acc, n)) * n);
    return {
        ok: true,
        rows: [
            { label: "GCD (HCF)", value: g.toLocaleString("en-US"), primary: true },
            { label: "LCM", value: l.toLocaleString("en-US"), primary: true },
            { label: "Coprime", value: g === BigInt(1) ? "Yes" : "No" },
        ],
    };
}

// ---------------------------------------------------------------- Factorial

export function factorial(n: number): bigint {
    let out = BigInt(1);
    for (let i = BigInt(2); i <= BigInt(n); i++) out *= i;
    return out;
}

export function calculateFactorial(fields: Fields): CalcResult {
    const n = readInt(fields, "n", "n", 5000);
    if (typeof n === "string") return err(n);
    if (n < BigInt(0)) return err("Factorial is only defined for whole numbers 0 or greater.");
    const value = factorial(Number(n)).toString();
    return {
        ok: true,
        rows: [
            { label: `${n}!`, value: value.length > 60 ? `${value.slice(0, 20)}…${value.slice(-20)}` : value, primary: true },
            { label: "Digits", value: value.length.toLocaleString("en-US") },
            { label: "Trailing zeros", value: String(value.length - value.replace(/0+$/, "").length) },
        ],
        note: value.length > 60 ? `Full value: ${value}` : undefined,
    };
}

// ---------------------------------------------------------------- Modulo

export function calculateModulo(fields: Fields): CalcResult {
    const a = readInt(fields, "a", "Dividend");
    const n = readInt(fields, "n", "Divisor");
    if (typeof a === "string") return err(a);
    if (typeof n === "string") return err(n);
    if (n === BigInt(0)) return err("Divisor cannot be 0.");
    const truncated = a % n;
    const abs = n < BigInt(0) ? -n : n;
    const euclid = ((a % abs) + abs) % abs;
    const floored = truncated !== BigInt(0) && (truncated < BigInt(0)) !== (n < BigInt(0)) ? truncated + n : truncated;
    const quotient = (a - floored) / n;
    return {
        ok: true,
        rows: [
            { label: "a mod n (floored, like Python)", value: floored.toString(), primary: true },
            { label: "Remainder (truncated, like JavaScript %)", value: truncated.toString() },
            { label: "Euclidean (always ≥ 0)", value: euclid.toString() },
            { label: "Quotient (floored)", value: quotient.toString() },
        ],
    };
}

// ---------------------------------------------------------------- Logarithm

export function calculateLogarithm(fields: Fields): CalcResult {
    const x = read(fields, "x", "Number");
    const base = read(fields, "base", "Base");
    if (typeof x === "string") return err(x);
    if (typeof base === "string") return err(base);
    if (x <= 0) return err("Number must be greater than 0.");
    if (base <= 0 || base === 1) return err("Base must be greater than 0 and not 1.");
    return {
        ok: true,
        rows: [
            { label: `log base ${fmt(base)}`, value: fmt(Math.log(x) / Math.log(base), 10), primary: true },
            { label: "Natural log (ln)", value: fmt(Math.log(x), 10) },
            { label: "log10", value: fmt(Math.log10(x), 10) },
            { label: "log2", value: fmt(Math.log2(x), 10) },
        ],
    };
}

// ---------------------------------------------------------------- Quadratic

export function solveQuadratic(a: number, b: number, c: number): { real: boolean; roots: [string, string] | [string]; discriminant: number } {
    const d = b * b - 4 * a * c;
    if (d > 0) {
        const s = Math.sqrt(d);
        return { real: true, discriminant: d, roots: [fmt((-b + s) / (2 * a), 10), fmt((-b - s) / (2 * a), 10)] };
    }
    if (d === 0) return { real: true, discriminant: d, roots: [fmt(-b / (2 * a), 10)] };
    const re = fmt(-b / (2 * a), 10);
    const im = fmt(Math.sqrt(-d) / (2 * Math.abs(a)), 10);
    return { real: false, discriminant: d, roots: [`${re} + ${im}i`, `${re} − ${im}i`] };
}

export function calculateQuadratic(fields: Fields): CalcResult {
    const a = read(fields, "a", "a");
    const b = read(fields, "b", "b");
    const c = read(fields, "c", "c");
    for (const v of [a, b, c]) if (typeof v === "string") return err(v);
    if (a === 0) return err("a cannot be 0, otherwise the equation is linear.");
    const { roots, discriminant, real } = solveQuadratic(a as number, b as number, c as number);
    const rows: CalcRow[] = roots.map((root, i) => ({ label: roots.length === 1 ? "Root (double)" : `Root ${i + 1}`, value: root, primary: true }));
    rows.push({ label: "Discriminant", value: fmt(discriminant) });
    rows.push({ label: "Vertex", value: `(${fmt(-(b as number) / (2 * (a as number)))}, ${fmt((c as number) - ((b as number) ** 2) / (4 * (a as number)))})` });
    return { ok: true, rows, note: real ? undefined : "The discriminant is negative, so the roots are complex." };
}

// ---------------------------------------------------------------- Permutation / combination

export function nPr(n: bigint, r: bigint): bigint {
    let out = BigInt(1);
    for (let i = n - r + BigInt(1); i <= n; i++) out *= i;
    return out;
}

export function nCr(n: bigint, r: bigint): bigint {
    const k = r > n - r ? n - r : r;
    let out = BigInt(1);
    for (let i = BigInt(1); i <= k; i++) out = (out * (n - k + i)) / i;
    return out;
}

export function calculatePermutationCombination(fields: Fields): CalcResult {
    const n = readInt(fields, "n", "n", 10000);
    const r = readInt(fields, "r", "r", 10000);
    if (typeof n === "string") return err(n);
    if (typeof r === "string") return err(r);
    if (n < BigInt(0) || r < BigInt(0)) return err("n and r must be 0 or greater.");
    if (r > n) return err("r cannot be greater than n.");
    const show = (v: bigint) => {
        const s = v.toString();
        return s.length > 40 ? `${s.slice(0, 16)}…${s.slice(-16)} (${s.length} digits)` : v.toLocaleString("en-US");
    };
    return {
        ok: true,
        rows: [
            { label: "Permutations nPr", value: show(nPr(n, r)), primary: true },
            { label: "Combinations nCr", value: show(nCr(n, r)), primary: true },
            { label: "With repetition n^r", value: show(n ** r) },
            { label: "Multisets C(n+r−1, r)", value: n === BigInt(0) && r > BigInt(0) ? "0" : show(nCr(n + r - BigInt(1) < BigInt(0) ? BigInt(0) : n + r - BigInt(1), r)) },
        ],
    };
}
