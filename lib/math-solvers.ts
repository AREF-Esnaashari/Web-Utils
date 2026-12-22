/**
 * DOM-free maths solvers for CalculatorTool: ratios, proportions, primality
 * and linear equations. Each takes raw string fields and returns result rows.
 */
import type { CalcResult, CalcRow } from "@/lib/finance-calc";

type Fields = Record<string, string>;

function run(fn: () => CalcRow[] | { rows: CalcRow[]; note?: string }): CalcResult {
    try {
        const out = fn();
        return Array.isArray(out) ? { ok: true, rows: out } : { ok: true, ...out };
    } catch (error) {
        if (error instanceof Error && !(error instanceof TypeError)) return { ok: false, error: error.message };
        throw error;
    }
}

function num(fields: Fields, key: string, label: string, optional = false): number {
    const raw = (fields[key] ?? "").replace(/[\s,]/g, "");
    if (raw === "") {
        if (optional) return Number.NaN;
        throw new Error(`Enter a value for ${label}.`);
    }
    const v = Number(raw);
    if (!Number.isFinite(v)) throw new Error(`${label} must be a number.`);
    return v;
}

const fx = (v: number, d = 6) => String(Number(v.toFixed(d)));
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Scales decimals to integers so 1.5 : 2 simplifies to 3 : 4. */
function toIntegers(values: number[]): number[] {
    const decimals = Math.max(...values.map((v) => (String(v).split(".")[1] ?? "").length));
    const scale = 10 ** Math.min(decimals, 9);
    return values.map((v) => Math.round(v * scale));
}

export function ratioCalc(fields: Fields): CalcResult {
    return run(() => {
        const parts = (fields.ratio ?? "").split(/\s*[:/]\s*|\s+to\s+/i).filter(Boolean).map((p) => {
            const v = Number(p.replace(/,/g, ""));
            if (!Number.isFinite(v) || v < 0) throw new Error(`"${p}" is not a non-negative number.`);
            return v;
        });
        if (parts.length < 2) throw new Error("Enter a ratio with at least two parts, like 16:9 or 2:3:5.");
        if (parts.every((p) => p === 0)) throw new Error("A ratio needs at least one non-zero part.");
        const ints = toIntegers(parts);
        const g = ints.reduce((a, b) => gcd(a, b));
        const simple = ints.map((v) => v / g);
        const total = parts.reduce((s, p) => s + p, 0);
        const rows: CalcRow[] = [
            { label: "Simplified", value: simple.join(" : "), primary: true },
            { label: "As 1 : n", value: parts[0] ? parts.map((p) => fx(p / parts[0], 4)).join(" : ") : "n/a (first part is 0)" },
            { label: "Share of total", value: parts.map((p) => `${fx((p / total) * 100, 2)}%`).join(" · ") },
        ];
        const amount = num(fields, "amount", "Amount to split", true);
        if (Number.isFinite(amount)) rows.push({ label: `Split ${fx(amount)} in this ratio`, value: parts.map((p) => fx((amount * p) / total, 4)).join(" · "), primary: true });
        const scaleFirst = num(fields, "scaleTo", "Scale first part to", true);
        if (Number.isFinite(scaleFirst)) {
            if (!parts[0]) throw new Error("The first part is 0, so the ratio can't be scaled from it.");
            rows.push({ label: `Scaled so the first part is ${fx(scaleFirst)}`, value: parts.map((p) => fx((p * scaleFirst) / parts[0], 4)).join(" : "), primary: true });
        }
        return rows;
    });
}

export function proportionCalc(fields: Fields): CalcResult {
    return run(() => {
        const keys = ["a", "b", "c", "d"] as const;
        const vals = keys.map((k) => num(fields, k, k.toUpperCase(), true));
        const missing = vals.map((v, i) => (Number.isNaN(v) ? i : -1)).filter((i) => i >= 0);
        if (missing.length !== 1) throw new Error("Leave exactly one of A, B, C and D empty to solve A/B = C/D.");
        const [a, b, c, d] = vals;
        const m = missing[0];
        let x: number;
        if (m === 0) x = (b * c) / d;
        else if (m === 1) x = (a * d) / c;
        else if (m === 2) x = (a * d) / b;
        else x = (b * c) / a;
        const divisor = [d, c, b, a][m];
        if (divisor === 0) throw new Error("That proportion would need a division by zero.");
        const solved = [...vals];
        solved[m] = x;
        return {
            rows: [
                { label: `${keys[m].toUpperCase()} =`, value: fx(x, 8), primary: true },
                { label: "Proportion", value: `${fx(solved[0])} / ${fx(solved[1])} = ${fx(solved[2])} / ${fx(solved[3])}` },
                { label: "Ratio value", value: solved[1] ? fx(solved[0] / solved[1], 8) : "undefined" },
            ],
            note: "Cross-multiplication: A × D = B × C.",
        };
    });
}

export function isPrime(n: bigint): boolean {
    if (n < BigInt(2)) return false;
    const small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37].map(BigInt);
    for (const p of small) {
        if (n === p) return true;
        if (n % p === BigInt(0)) return false;
    }
    let d = n - BigInt(1);
    let r = 0;
    while (d % BigInt(2) === BigInt(0)) {
        d /= BigInt(2);
        r++;
    }
    const modPow = (base: bigint, exp: bigint, mod: bigint) => {
        let result = BigInt(1);
        let b = base % mod;
        let e = exp;
        while (e > BigInt(0)) {
            if (e % BigInt(2) === BigInt(1)) result = (result * b) % mod;
            b = (b * b) % mod;
            e /= BigInt(2);
        }
        return result;
    };
    witness: for (const a of small) {
        let x = modPow(a, d, n);
        if (x === BigInt(1) || x === n - BigInt(1)) continue;
        for (let i = 1; i < r; i++) {
            x = (x * x) % n;
            if (x === n - BigInt(1)) continue witness;
        }
        return false;
    }
    return true;
}

function factorize(n: bigint): bigint[] {
    const out: bigint[] = [];
    let m = n;
    for (let p = BigInt(2); p * p <= m && p < BigInt(1000000); p += p === BigInt(2) ? BigInt(1) : BigInt(2)) {
        while (m % p === BigInt(0)) {
            out.push(p);
            m /= p;
        }
    }
    if (m > BigInt(1)) out.push(m);
    return out;
}

export function primeCheck(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.n ?? "").replace(/[\s,_]/g, "");
        if (!/^\d+$/.test(raw)) throw new Error("Enter a whole number of 0 or more.");
        if (raw.length > 40) throw new Error("Use a number with 40 digits or fewer.");
        const n = BigInt(raw);
        const prime = isPrime(n);
        const rows: CalcRow[] = [{ label: "Result", value: n < BigInt(2) ? `${n} is neither prime nor composite` : prime ? `${n} is prime` : `${n} is not prime (composite)`, primary: true }];
        if (n >= BigInt(4) && !prime) {
            const factors = factorize(n);
            const counts = new Map<string, number>();
            for (const f of factors) counts.set(f.toString(), (counts.get(f.toString()) ?? 0) + 1);
            const complete = factors.every((f, i) => i < factors.length - 1 || f < BigInt(1000000) * BigInt(1000000) || isPrime(f));
            rows.push({ label: "Prime factorization", value: [...counts].map(([p, c]) => (c > 1 ? `${p}^${c}` : p)).join(" × ") + (complete ? "" : " (last factor may be composite)") });
            rows.push({ label: "Smallest divisor", value: factors[0].toString() });
        }
        if (n < BigInt(10) ** BigInt(15)) {
            let below = n - BigInt(1);
            while (below >= BigInt(2) && !isPrime(below)) below--;
            let above = n + BigInt(1);
            while (!isPrime(above)) above++;
            rows.push({ label: "Previous prime", value: below >= BigInt(2) ? below.toString() : "none" }, { label: "Next prime", value: above.toString() });
        }
        rows.push({ label: "Parity", value: n % BigInt(2) === BigInt(0) ? "even" : "odd" });
        return { rows, note: "Primality uses a deterministic Miller-Rabin test (exact for every number below 3.3 × 10^24)." };
    });
}

export function linearEquation(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.equation ?? "").replace(/\s+/g, "").replace(/−/g, "-").replace(/×/g, "*");
        if (!raw) throw new Error("Enter an equation like 3x + 5 = 20.");
        const sides = raw.split("=");
        if (sides.length !== 2 || !sides[0] || !sides[1]) throw new Error("The equation needs exactly one = sign with something on both sides.");
        const vars = new Set(raw.match(/[a-z]/gi) ?? []);
        if (vars.size !== 1) throw new Error("Use exactly one variable letter, such as x.");
        const v = [...vars][0];
        const parse = (side: string): [number, number] => {
            let coef = 0;
            let constant = 0;
            const terms = side.replace(/-/g, "+-").split("+").filter((t) => t && t !== "-");
            for (const term of terms) {
                const m = new RegExp(`^(-?)(\\d*\\.?\\d*)(?:\\*?(${v}))?(?:/(\\d*\\.?\\d+))?$`, "i").exec(term);
                if (!m || (!m[2] && !m[3])) throw new Error(`"${term}" is not a linear term. Use forms like 3x, -x, 2.5 or x/4.`);
                const sign = m[1] ? -1 : 1;
                const value = (m[2] ? Number(m[2]) : 1) / (m[4] ? Number(m[4]) : 1);
                if (m[3]) coef += sign * value;
                else constant += sign * value;
            }
            return [coef, constant];
        };
        const [a1, b1] = parse(sides[0]);
        const [a2, b2] = parse(sides[1]);
        const a = a1 - a2;
        const b = b2 - b1;
        if (a === 0) return [{ label: "Result", value: b === 0 ? "Every value is a solution (identity)" : "No solution (the variable cancels out)", primary: true }];
        const x = b / a;
        return [
            { label: `${v} =`, value: fx(x, 10), primary: true },
            { label: "Rearranged", value: `${fx(a)}${v} = ${fx(b)}` },
            { label: "Check", value: `${fx(a1 * x + b1, 8)} = ${fx(a2 * x + b2, 8)}` },
        ];
    });
}
