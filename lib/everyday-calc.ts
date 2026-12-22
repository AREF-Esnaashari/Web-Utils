/**
 * DOM-free everyday calculators (units, dates, maths) for CalculatorTool.
 * Each takes the raw string field values and returns result rows or an error.
 */
import type { CalcResult, CalcRow } from "@/lib/finance-calc";
import { convertUnit, formatQuantity, getCategory, parseQuantity } from "@/lib/unit-convert";

type Fields = Record<string, string>;

class InputError extends Error {}
const fail = (message: string): never => {
    throw new InputError(message);
};

function run(fn: () => CalcRow[] | { rows: CalcRow[]; note?: string }): CalcResult {
    try {
        const out = fn();
        return Array.isArray(out) ? { ok: true, rows: out } : { ok: true, ...out };
    } catch (error) {
        if (error instanceof InputError || (error instanceof Error && !(error instanceof TypeError) && !(error instanceof RangeError))) {
            return { ok: false, error: error.message };
        }
        throw error;
    }
}

function num(fields: Fields, key: string, label: string, opts: { min?: number; max?: number; integer?: boolean; positive?: boolean; optional?: boolean } = {}): number {
    const raw = (fields[key] ?? "").replace(/[\s,_]/g, "");
    if (raw === "") {
        if (opts.optional) return Number.NaN;
        fail(`Enter a value for ${label}.`);
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) fail(`${label} must be a number.`);
    if (opts.integer && !Number.isInteger(value)) fail(`${label} must be a whole number.`);
    if (opts.positive && value <= 0) fail(`${label} must be greater than 0.`);
    if (opts.min !== undefined && value < opts.min) fail(`${label} must be at least ${opts.min}.`);
    if (opts.max !== undefined && value > opts.max) fail(`${label} must be at most ${opts.max}.`);
    return value;
}

const fmt = (value: number, digits = 4) => (Number.isFinite(value) ? Number(value.toFixed(digits)).toLocaleString("en-US", { maximumFractionDigits: digits }) : "undefined");

// ---------------------------------------------------------------- Units

export function unitConverter(category: string) {
    return (fields: Fields): CalcResult =>
        run(() => {
            const cat = getCategory(category);
            const value = parseQuantity(fields.value ?? "");
            const from = fields.from || cat.defaultFrom;
            const unit = cat.units.find((u) => u.id === from);
            if (!unit) fail("Choose a unit to convert from.");
            return cat.units
                .filter((u) => u.id !== from)
                .map((u) => ({ label: u.label, value: `${formatQuantity(convertUnit(value, cat.id, from, u.id))} ${u.symbol}`, primary: u.id === cat.defaultTo || (from === cat.defaultTo && u.id === cat.defaultFrom) }));
        });
}

export function unitOptions(category: string): { value: string; label: string }[] {
    return getCategory(category).units.map((u) => ({ value: u.id, label: `${u.label} (${u.symbol})` }));
}

export function unitDefaultFrom(category: string): string {
    return getCategory(category).defaultFrom;
}

const COOKING: Record<string, [string, number]> = {
    tsp: ["Teaspoon (US)", 4.92892159375],
    tbsp: ["Tablespoon (US)", 14.78676478125],
    floz: ["Fluid ounce (US)", 29.5735295625],
    cup: ["Cup (US)", 236.5882365],
    metriccup: ["Cup (metric)", 250],
    pint: ["Pint (US)", 473.176473],
    quart: ["Quart (US)", 946.352946],
    gallon: ["Gallon (US)", 3785.411784],
    ml: ["Millilitre", 1],
    l: ["Litre", 1000],
};

export const COOKING_UNITS = Object.entries(COOKING).map(([value, [label]]) => ({ value, label }));

const DENSITY: Record<string, number> = { water: 1, flour: 0.53, sugar: 0.85, brownsugar: 0.83, butter: 0.911, honey: 1.42, rice: 0.85, oil: 0.92, milk: 1.03, salt: 1.2 };

export function cookingConvert(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Amount", { min: 0 });
        const from = COOKING[fields.from] ? fields.from : "cup";
        const ml = amount * COOKING[from][1];
        const density = DENSITY[fields.ingredient] ?? 1;
        const rows: CalcRow[] = Object.entries(COOKING)
            .filter(([id]) => id !== from)
            .map(([, [label, factor]]) => ({ label, value: fmt(ml / factor, 3) }));
        rows.unshift({ label: "Weight (grams)", value: `${fmt(ml * density, 1)} g`, primary: true }, { label: "Weight (ounces)", value: `${fmt((ml * density) / 28.349523125, 2)} oz` });
        return { rows, note: "Weights use typical densities; packed or sifted ingredients vary." };
    });
}

// ---------------------------------------------------------------- Numbers

const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz";

function parseBigInt(raw: string, base: number, label: string): bigint {
    let text = raw.trim().toLowerCase().replace(/[\s_]/g, "");
    const negative = text.startsWith("-");
    if (negative) text = text.slice(1);
    if (base === 16) text = text.replace(/^0x/, "");
    if (base === 2) text = text.replace(/^0b/, "");
    if (base === 8) text = text.replace(/^0o/, "");
    if (!text) fail(`Enter a value for ${label}.`);
    let n = BigInt(0);
    for (const ch of text) {
        const d = DIGITS.indexOf(ch);
        if (d < 0 || d >= base) fail(`"${ch}" is not a valid base-${base} digit in ${label}.`);
        n = n * BigInt(base) + BigInt(d);
    }
    return negative ? -n : n;
}

export function numberBase(fields: Fields): CalcResult {
    return run(() => {
        const base = num(fields, "base", "Input base", { integer: true, min: 2, max: 36 });
        const n = parseBigInt(fields.value ?? "", base, "Number");
        const custom = num(fields, "to", "Custom base", { integer: true, min: 2, max: 36, optional: true });
        const rows: CalcRow[] = [
            { label: "Decimal (base 10)", value: n.toString(10), primary: base !== 10 },
            { label: "Binary (base 2)", value: n.toString(2), primary: base === 10 },
            { label: "Octal (base 8)", value: n.toString(8) },
            { label: "Hexadecimal (base 16)", value: n.toString(16).toUpperCase(), primary: base === 10 },
            { label: "Base 36", value: n.toString(36) },
        ];
        if (Number.isFinite(custom) && ![2, 8, 10, 16, 36].includes(custom)) rows.push({ label: `Base ${custom}`, value: n.toString(custom) });
        return rows;
    });
}

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const SCALES = ["", "thousand", "million", "billion", "trillion", "quadrillion", "quintillion", "sextillion", "septillion", "octillion", "nonillion", "decillion"];

function under1000(n: number): string {
    const parts: string[] = [];
    if (n >= 100) {
        parts.push(`${ONES[Math.floor(n / 100)]} hundred`);
        n %= 100;
    }
    if (n >= 20) parts.push(TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : ""));
    else if (n > 0 || !parts.length) parts.push(ONES[n]);
    return parts.join(" ");
}

export function integerToWords(value: bigint): string {
    if (value === BigInt(0)) return "zero";
    if (value < BigInt(0)) return `minus ${integerToWords(-value)}`;
    const groups: number[] = [];
    for (let v = value; v > BigInt(0); v /= BigInt(1000)) groups.push(Number(v % BigInt(1000)));
    if (groups.length > SCALES.length) fail("That number is too large to spell out (limit: decillions).");
    return groups
        .map((g, i) => (g ? `${under1000(g)}${SCALES[i] ? ` ${SCALES[i]}` : ""}` : ""))
        .filter(Boolean)
        .reverse()
        .join(" ");
}

export function numberToWords(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.value ?? "").trim().replace(/[,_\s]/g, "");
        if (!raw) fail("Enter a number.");
        const m = /^(-)?(\d+)(?:\.(\d+))?$/.exec(raw);
        if (!m) fail("Enter a plain number such as 1234.56.");
        const whole = BigInt(m![2]) * (m![1] ? -BigInt(1) : BigInt(1));
        const frac = m![3] ?? "";
        const words = integerToWords(whole);
        const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
        const rows: CalcRow[] = [
            { label: "In words", value: cap(frac ? `${words} point ${[...frac].map((d) => ONES[Number(d)]).join(" ")}` : words), primary: true },
        ];
        const cents = Math.round(Number(`0.${frac || "0"}`) * 100);
        const dollars = cents === 100 ? whole + (whole < BigInt(0) ? -BigInt(1) : BigInt(1)) : whole;
        rows.push({ label: "Cheque style", value: `${cap(integerToWords(dollars < BigInt(0) ? -dollars : dollars))} and ${String(cents % 100).padStart(2, "0")}/100` });
        if (!frac && whole > BigInt(0) && whole < BigInt(10) ** BigInt(36)) {
            const ord = words.replace(/(\w+)$/, (w) => {
                const special: Record<string, string> = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
                return special[w] ?? (w.endsWith("y") ? `${w.slice(0, -1)}ieth` : `${w}th`);
            });
            rows.push({ label: "Ordinal", value: cap(ord) });
        }
        return rows;
    });
}

export function bigNumber(fields: Fields): CalcResult {
    return run(() => {
        const a = parseBigInt(fields.a ?? "", 10, "First number");
        const b = parseBigInt(fields.b ?? "", 10, "Second number");
        const op = fields.op || "add";
        let result: bigint;
        if (op === "add") result = a + b;
        else if (op === "subtract") result = a - b;
        else if (op === "multiply") result = a * b;
        else if (op === "divide" || op === "mod") {
            if (b === BigInt(0)) fail("You can't divide by zero.");
            result = op === "divide" ? a / b : a % b;
        } else if (op === "power") {
            if (b < BigInt(0)) fail("Use a non-negative exponent for integer powers.");
            if (b > BigInt(100000)) fail("Exponent is too large (limit 100,000).");
            result = a ** b;
        } else {
            const gcd = (x: bigint, y: bigint): bigint => (y === BigInt(0) ? (x < BigInt(0) ? -x : x) : gcd(y, x % y));
            result = gcd(a, b);
        }
        const text = result!.toString();
        const rows: CalcRow[] = [{ label: "Result", value: text, primary: true }, { label: "Digits", value: String(text.replace("-", "").length) }];
        if (op === "divide") rows.push({ label: "Remainder", value: (a % b).toString() });
        return rows;
    });
}

export function bitwise(fields: Fields): CalcResult {
    return run(() => {
        const base = Number(fields.base || 10);
        const a = parseBigInt(fields.a ?? "", base, "A");
        const bRaw = (fields.b ?? "").trim();
        const b = bRaw ? parseBigInt(bRaw, base, "B") : BigInt(0);
        const bits = BigInt(Number(fields.bits || 32));
        const mask = (BigInt(1) << bits) - BigInt(1);
        const wrap = (v: bigint) => v & mask;
        const show = (v: bigint) => {
            const u = wrap(v);
            return `${u.toString(10)}  ·  0x${u.toString(16).toUpperCase()}  ·  ${u.toString(2).padStart(Number(bits), "0").replace(/(.{4})(?=.)/g, "$1 ")}`;
        };
        const shift = Number(b);
        const shiftOk = shift >= 0 && shift <= Number(bits);
        const outOfRange = `Shift must be from 0 to ${bits}`;
        return [
            { label: "A AND B", value: show(a & b), primary: true },
            { label: "A OR B", value: show(a | b) },
            { label: "A XOR B", value: show(a ^ b) },
            { label: "NOT A", value: show(~a) },
            { label: `A << ${shift}`, value: shiftOk ? show(a << b) : outOfRange },
            { label: `A >> ${shift} (logical)`, value: shiftOk ? show(wrap(a) >> b) : outOfRange },
        ];
    });
}

function parseFraction(raw: string, label: string): [bigint, bigint] {
    const text = raw.trim();
    const mixed = /^(-)?(\d+)\s+(\d+)\/(\d+)$/.exec(text);
    if (mixed) {
        const den = BigInt(mixed[4]);
        if (den === BigInt(0)) fail(`${label} has a zero denominator.`);
        const n = BigInt(mixed[2]) * den + BigInt(mixed[3]);
        return [mixed[1] ? -n : n, den];
    }
    const frac = /^(-?\d+)\s*\/\s*(-?\d+)$/.exec(text);
    if (frac) {
        const den = BigInt(frac[2]);
        if (den === BigInt(0)) fail(`${label} has a zero denominator.`);
        return [BigInt(frac[1]), den];
    }
    const dec = /^(-)?(\d*)\.?(\d*)$/.exec(text);
    if (dec && (dec[2] || dec[3])) {
        const den = BigInt(10) ** BigInt(dec[3].length);
        const n = BigInt((dec[2] || "0") + dec[3]);
        return [dec[1] ? -n : n, den];
    }
    return fail(`${label} must be a fraction like 3/4, a mixed number like 1 1/2, or a decimal.`);
}

const bgcd = (a: bigint, b: bigint): bigint => (b === BigInt(0) ? (a < BigInt(0) ? -a : a) : bgcd(b, a % b));

function simplify([n, d]: [bigint, bigint]): [bigint, bigint] {
    if (d < BigInt(0)) {
        n = -n;
        d = -d;
    }
    const g = bgcd(n, d) || BigInt(1);
    return [n / g, d / g];
}

export function fractionCalc(fields: Fields): CalcResult {
    return run(() => {
        const [an, ad] = parseFraction(fields.a ?? "", "First fraction");
        const [bn, bd] = parseFraction(fields.b ?? "", "Second fraction");
        const op = fields.op || "add";
        let r: [bigint, bigint];
        if (op === "add") r = [an * bd + bn * ad, ad * bd];
        else if (op === "subtract") r = [an * bd - bn * ad, ad * bd];
        else if (op === "multiply") r = [an * bn, ad * bd];
        else {
            if (bn === BigInt(0)) fail("You can't divide by zero.");
            r = [an * bd, ad * bn];
        }
        const [n, d] = simplify(r);
        const whole = n / d;
        const rem = (n < BigInt(0) ? -n : n) % d;
        return [
            { label: "Result", value: d === BigInt(1) ? n.toString() : `${n}/${d}`, primary: true },
            { label: "Mixed number", value: rem === BigInt(0) ? whole.toString() : whole === BigInt(0) ? `${n}/${d}` : `${whole} ${rem}/${d}` },
            { label: "Decimal", value: fmt(Number(n) / Number(d), 10) },
        ];
    });
}

export function exponentRoot(fields: Fields): CalcResult {
    return run(() => {
        const x = num(fields, "base", "Base");
        const n = num(fields, "exponent", "Exponent / root");
        const power = x ** n;
        let root: number;
        if (n === 0) root = Number.NaN;
        else if (x < 0 && Number.isInteger(n) && Math.abs(n) % 2 === 1) root = -((-x) ** (1 / n));
        else root = x ** (1 / n);
        return [
            { label: `${x} ^ ${n}`, value: Number.isFinite(power) ? fmt(power, 10) : "Too large or undefined", primary: true },
            { label: `${n}th root of ${x}`, value: Number.isNaN(root) ? "Undefined (no real root)" : fmt(root, 10) },
            { label: "Square root", value: x < 0 ? "Undefined (no real root)" : fmt(Math.sqrt(x), 10) },
            { label: "Cube root", value: fmt(Math.cbrt(x), 10) },
            { label: `log${"\u2081\u2080"} of ${x}`, value: x > 0 ? fmt(Math.log10(x), 10) : "Undefined" },
        ];
    });
}

export function probability(fields: Fields): CalcResult {
    return run(() => {
        const a = num(fields, "a", "P(A)", { min: 0, max: 1 });
        const b = num(fields, "b", "P(B)", { min: 0, max: 1 });
        const pct = (p: number) => `${fmt(p, 6)} (${fmt(p * 100, 4)}%)`;
        return {
            rows: [
                { label: "P(A and B)", value: pct(a * b), primary: true },
                { label: "P(A or B)", value: pct(a + b - a * b), primary: true },
                { label: "P(not A)", value: pct(1 - a) },
                { label: "P(not B)", value: pct(1 - b) },
                { label: "P(exactly one)", value: pct(a + b - 2 * a * b) },
                { label: "P(neither)", value: pct((1 - a) * (1 - b)) },
                { label: "P(A | B)", value: pct(a) },
            ],
            note: "Assumes A and B are independent events. Enter probabilities from 0 to 1.",
        };
    });
}

// ---------------------------------------------------------------- Geometry, screens and print

const gcdNum = (a: number, b: number): number => (b === 0 ? a : gcdNum(b, a % b));

export function aspectRatio(fields: Fields): CalcResult {
    return run(() => {
        const w = num(fields, "width", "Width", { positive: true });
        const h = num(fields, "height", "Height", { positive: true });
        const scale = 1e6;
        const g = gcdNum(Math.round(w * scale), Math.round(h * scale));
        const rw = Math.round(w * scale) / g;
        const rh = Math.round(h * scale) / g;
        const rows: CalcRow[] = [
            { label: "Aspect ratio", value: rw < 10000 && rh < 10000 ? `${rw}:${rh}` : `${fmt(w / h, 4)}:1`, primary: true },
            { label: "Decimal", value: `${fmt(w / h, 4)}:1` },
        ];
        const newW = num(fields, "newWidth", "New width", { positive: true, optional: true });
        const newH = num(fields, "newHeight", "New height", { positive: true, optional: true });
        if (Number.isFinite(newW)) rows.push({ label: `Height at width ${fmt(newW)}`, value: fmt((newW * h) / w, 2), primary: true });
        if (Number.isFinite(newH)) rows.push({ label: `Width at height ${fmt(newH)}`, value: fmt((newH * w) / h, 2), primary: true });
        return rows;
    });
}

export function dpiPrintSize(fields: Fields): CalcResult {
    return run(() => {
        const w = num(fields, "width", "Width in pixels", { positive: true });
        const h = num(fields, "height", "Height in pixels", { positive: true });
        const dpi = num(fields, "dpi", "DPI", { positive: true });
        const wi = w / dpi;
        const hi = h / dpi;
        return [
            { label: "Print size (inches)", value: `${fmt(wi, 2)} × ${fmt(hi, 2)} in`, primary: true },
            { label: "Print size (cm)", value: `${fmt(wi * 2.54, 2)} × ${fmt(hi * 2.54, 2)} cm`, primary: true },
            { label: "Megapixels", value: fmt((w * h) / 1e6, 2) },
            { label: "Max size at 300 DPI", value: `${fmt(w / 300, 2)} × ${fmt(h / 300, 2)} in` },
            { label: "Max size at 150 DPI", value: `${fmt(w / 150, 2)} × ${fmt(h / 150, 2)} in` },
        ];
    });
}

// ---------------------------------------------------------------- Time, pace and speed

function parseDuration(raw: string, label: string): number {
    const text = raw.trim();
    if (!text) fail(`Enter ${label}.`);
    const parts = text.split(":");
    if (parts.length > 3 || parts.some((p) => !/^\d+(\.\d+)?$/.test(p))) fail(`${label} must look like 45:30 or 1:05:00 (or a number of minutes).`);
    const nums = parts.map(Number);
    if (nums.length === 1) return nums[0] * 60;
    if (nums.length === 2) return nums[0] * 60 + nums[1];
    return nums[0] * 3600 + nums[1] * 60 + nums[2];
}

function clock(seconds: number): string {
    const s = Math.round(seconds);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}

export function runningPace(fields: Fields): CalcResult {
    return run(() => {
        const distance = num(fields, "distance", "Distance", { positive: true });
        const unit = fields.unit === "mi" ? "mi" : "km";
        const seconds = parseDuration(fields.time ?? "", "Finish time");
        if (seconds <= 0) fail("Finish time must be more than zero.");
        const km = unit === "km" ? distance : distance * 1.609344;
        const perKm = seconds / km;
        const perMi = perKm * 1.609344;
        return [
            { label: "Pace per km", value: `${clock(perKm)} /km`, primary: unit === "km" },
            { label: "Pace per mile", value: `${clock(perMi)} /mi`, primary: unit === "mi" },
            { label: "Speed", value: `${fmt(km / (seconds / 3600), 2)} km/h · ${fmt(km / 1.609344 / (seconds / 3600), 2)} mph` },
            { label: "5K at this pace", value: clock(perKm * 5) },
            { label: "10K at this pace", value: clock(perKm * 10) },
            { label: "Half marathon at this pace", value: clock(perKm * 21.0975) },
            { label: "Marathon at this pace", value: clock(perKm * 42.195) },
        ];
    });
}

export function speedDistanceTime(fields: Fields): CalcResult {
    return run(() => {
        const solve = fields.solve || "speed";
        const rows: CalcRow[] = [];
        if (solve === "speed") {
            const d = num(fields, "distance", "Distance", { positive: true });
            const t = parseDuration(fields.time ?? "", "Time") / 3600;
            if (t <= 0) fail("Time must be more than zero.");
            rows.push({ label: "Speed", value: `${fmt(d / t, 3)} per hour`, primary: true });
        } else if (solve === "distance") {
            const s = num(fields, "speed", "Speed", { min: 0 });
            const t = parseDuration(fields.time ?? "", "Time") / 3600;
            rows.push({ label: "Distance", value: fmt(s * t, 3), primary: true });
        } else {
            const d = num(fields, "distance", "Distance", { min: 0 });
            const s = num(fields, "speed", "Speed", { positive: true });
            rows.push({ label: "Time", value: clock((d / s) * 3600), primary: true }, { label: "Hours", value: fmt(d / s, 4) });
        }
        return { rows, note: "Use the same distance unit for distance and speed (e.g. km and km/h). Time is h:mm:ss, mm:ss or minutes." };
    });
}

function parseClock(raw: string, label: string): number {
    const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?$/i.exec(raw.trim());
    if (!m) return fail(`${label} must be a time like 09:30, 21:15 or 9:30 pm.`);
    let h = Number(m[1]);
    const min = Number(m[2]);
    const s = Number(m[3] ?? 0);
    if (m[4]) {
        if (h < 1 || h > 12) fail(`${label}: use 1-12 with am/pm.`);
        h = (h % 12) + (m[4].toLowerCase() === "pm" ? 12 : 0);
    }
    if (h > 23 || min > 59 || s > 59) fail(`${label} is not a valid time.`);
    return h * 3600 + min * 60 + s;
}

const timeOfDay = (seconds: number) => {
    const s = ((Math.round(seconds) % 86400) + 86400) % 86400;
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} (${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"})`;
};

export function durationCalc(fields: Fields): CalcResult {
    return run(() => {
        const start = parseClock(fields.start ?? "", "Start time");
        const end = parseClock(fields.end ?? "", "End time");
        const brk = num(fields, "break", "Break (minutes)", { min: 0, optional: true });
        let diff = end - start;
        const overnight = diff < 0;
        if (overnight) diff += 86400;
        diff -= (Number.isFinite(brk) ? brk : 0) * 60;
        if (diff < 0) fail("The break is longer than the time between start and end.");
        return {
            rows: [
                { label: "Duration", value: `${Math.floor(diff / 3600)} h ${Math.round((diff % 3600) / 60)} min`, primary: true },
                { label: "Decimal hours", value: fmt(diff / 3600, 2) },
                { label: "Total minutes", value: fmt(diff / 60, 0) },
            ],
            note: overnight ? "End is earlier than start, so it is counted as the next day." : undefined,
        };
    });
}

export function sleepCalc(fields: Fields): CalcResult {
    return run(() => {
        const mode = fields.mode || "wake";
        const at = parseClock(fields.time ?? "", "Time");
        const fallAsleep = num(fields, "latency", "Minutes to fall asleep", { min: 0, max: 120, optional: true });
        const latency = (Number.isFinite(fallAsleep) ? fallAsleep : 15) * 60;
        const cycle = 90 * 60;
        const rows: CalcRow[] = [];
        for (let cycles = 6; cycles >= 3; cycles--) {
            const t = mode === "wake" ? at - cycles * cycle - latency : at + latency + cycles * cycle;
            rows.push({ label: `${cycles} cycles (${fmt((cycles * 90) / 60, 1)} h sleep)`, value: timeOfDay(t), primary: cycles === 5 || cycles === 6 });
        }
        return { rows, note: mode === "wake" ? "Times to go to bed so you wake between 90-minute sleep cycles." : "Times to set an alarm if you go to bed now." };
    });
}

// ---------------------------------------------------------------- Dates

function parseDate(raw: string, label: string, optional = false): Date | null {
    const text = (raw ?? "").trim();
    if (!text) {
        if (optional) return null;
        fail(`Enter ${label} as YYYY-MM-DD.`);
    }
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);
    if (!m) fail(`${label} must be a date like 2025-03-14 (YYYY-MM-DD).`);
    const [y, mo, d] = [Number(m![1]), Number(m![2]), Number(m![3])];
    const date = new Date(Date.UTC(y, mo - 1, d));
    if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) fail(`${label} is not a real calendar date.`);
    return date;
}

const DAY = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);
const weekday = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
const longDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export function isoWeek(d: Date): { year: number; week: number } {
    const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const yearStart = Date.UTC(t.getUTCFullYear(), 0, 1);
    return { year: t.getUTCFullYear(), week: Math.ceil(((t.getTime() - yearStart) / DAY + 1) / 7) };
}

function dayOfYear(d: Date): number {
    return Math.round((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1;
}

function today(): Date {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

function ymdDiff(a: Date, b: Date): { years: number; months: number; days: number } {
    let [from, to] = a <= b ? [a, b] : [b, a];
    let years = to.getUTCFullYear() - from.getUTCFullYear();
    let months = to.getUTCMonth() - from.getUTCMonth();
    let days = to.getUTCDate() - from.getUTCDate();
    if (days < 0) {
        months--;
        days += new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), 0)).getUTCDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    [from, to] = [from, to];
    return { years, months, days };
}

export function dayOfWeek(fields: Fields): CalcResult {
    return run(() => {
        const d = parseDate(fields.date ?? "", "Date")!;
        const w = isoWeek(d);
        const y = d.getUTCFullYear();
        const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
        return [
            { label: "Day of the week", value: weekday(d), primary: true },
            { label: "Full date", value: longDate(d) },
            { label: "Day of the year", value: `${dayOfYear(d)} of ${leap ? 366 : 365}` },
            { label: "ISO week", value: `Week ${w.week} of ${w.year}` },
            { label: "Leap year", value: leap ? "yes" : "no" },
        ];
    });
}

export function weekNumber(fields: Fields): CalcResult {
    return run(() => {
        const d = parseDate(fields.date ?? "", "Date", true) ?? today();
        const w = isoWeek(d);
        const jan1 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        const usWeek = Math.floor((dayOfYear(d) - 1 + jan1.getUTCDay()) / 7) + 1;
        const monday = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * DAY);
        const weeksInYear = isoWeek(new Date(Date.UTC(w.year, 11, 28))).week;
        return [
            { label: "ISO week number", value: `${w.week}`, primary: true },
            { label: "ISO week-year", value: `${w.year}-W${String(w.week).padStart(2, "0")}` },
            { label: "US week number (Sunday start)", value: String(usWeek) },
            { label: "Week runs", value: `${iso(monday)} to ${iso(new Date(monday.getTime() + 6 * DAY))}` },
            { label: `ISO weeks in ${w.year}`, value: String(weeksInYear) },
        ];
    });
}

export function addSubtractDays(fields: Fields): CalcResult {
    return run(() => {
        const start = parseDate(fields.date ?? "", "Start date", true) ?? today();
        const amount = num(fields, "amount", "Amount", { integer: true, min: -100000, max: 100000 });
        const unit = fields.unit || "days";
        const sign = fields.op === "subtract" ? -1 : 1;
        let result: Date;
        if (unit === "days") result = new Date(start.getTime() + sign * amount * DAY);
        else if (unit === "weeks") result = new Date(start.getTime() + sign * amount * 7 * DAY);
        else if (unit === "business") {
            result = new Date(start);
            let left = Math.abs(amount);
            const step = sign * Math.sign(amount || 1);
            while (left > 0) {
                result = new Date(result.getTime() + step * DAY);
                if (result.getUTCDay() !== 0 && result.getUTCDay() !== 6) left--;
            }
        } else {
            const months = sign * amount * (unit === "years" ? 12 : 1);
            const target = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months, 1));
            const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
            result = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(start.getUTCDate(), lastDay)));
        }
        if (Number.isNaN(result.getTime())) fail("The result is outside the supported date range.");
        return [
            { label: "Result", value: longDate(result), primary: true },
            { label: "ISO date", value: iso(result) },
            { label: "Days from start", value: String(Math.round((result.getTime() - start.getTime()) / DAY)) },
        ];
    });
}

export function dateDifference(fields: Fields): CalcResult {
    return run(() => {
        const a = parseDate(fields.start ?? "", "Start date")!;
        const b = parseDate(fields.end ?? "", "End date")!;
        const include = fields.include === "true" ? 1 : 0;
        const days = Math.abs(Math.round((b.getTime() - a.getTime()) / DAY)) + include;
        let business = 0;
        const [from, to] = a <= b ? [a, b] : [b, a];
        if (days <= 200000) {
            for (let t = from.getTime(); t < to.getTime() + include * DAY; t += DAY) {
                const wd = new Date(t).getUTCDay();
                if (wd !== 0 && wd !== 6) business++;
            }
        }
        const { years, months, days: d } = ymdDiff(a, b);
        return [
            { label: "Total days", value: days.toLocaleString("en-US"), primary: true },
            { label: "Years, months, days", value: `${years} y, ${months} m, ${d + include} d` },
            { label: "Weeks", value: `${Math.floor(days / 7)} weeks ${days % 7} days` },
            { label: "Weekdays (Mon–Fri)", value: business.toLocaleString("en-US") },
            { label: "Hours", value: (days * 24).toLocaleString("en-US") },
        ];
    });
}

export function ageCalc(fields: Fields): CalcResult {
    return run(() => {
        const birth = parseDate(fields.birth ?? "", "Date of birth")!;
        const asOf = parseDate(fields.asOf ?? "", "Age on date", true) ?? today();
        if (birth > asOf) fail("Date of birth is after the 'age on' date.");
        const { years, months, days } = ymdDiff(birth, asOf);
        const totalDays = Math.round((asOf.getTime() - birth.getTime()) / DAY);
        let next = new Date(Date.UTC(asOf.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate()));
        if (next.getUTCMonth() !== birth.getUTCMonth()) next = new Date(Date.UTC(asOf.getUTCFullYear(), 2, 1));
        if (next <= asOf) next = new Date(Date.UTC(asOf.getUTCFullYear() + 1, birth.getUTCMonth(), Math.min(birth.getUTCDate(), new Date(Date.UTC(asOf.getUTCFullYear() + 1, birth.getUTCMonth() + 1, 0)).getUTCDate())));
        const untilNext = Math.round((next.getTime() - asOf.getTime()) / DAY);
        return [
            { label: "Age", value: `${years} years, ${months} months, ${days} days`, primary: true },
            { label: "Total months", value: (years * 12 + months).toLocaleString("en-US") },
            { label: "Total weeks", value: Math.floor(totalDays / 7).toLocaleString("en-US") },
            { label: "Total days", value: totalDays.toLocaleString("en-US") },
            { label: "Born on a", value: weekday(birth) },
            { label: "Next birthday", value: untilNext === 0 || (asOf.getUTCMonth() === birth.getUTCMonth() && asOf.getUTCDate() === birth.getUTCDate()) ? "Today!" : `${longDate(next)} (in ${untilNext} days)` },
        ];
    });
}

export function unixTimestamp(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.value ?? "").trim();
        let ms: number;
        if (!raw) ms = Date.now();
        else if (/^-?\d+(\.\d+)?$/.test(raw)) {
            const n = Number(raw);
            const unit = fields.unit || "auto";
            ms = unit === "ms" || (unit === "auto" && Math.abs(n) >= 1e11) ? n : n * 1000;
        } else {
            const parsed = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T00:00:00Z` : raw);
            if (Number.isNaN(parsed)) fail("Enter a Unix timestamp (seconds or milliseconds) or a date like 2025-03-14T12:00:00Z.");
            ms = parsed;
        }
        const d = new Date(ms);
        if (Number.isNaN(d.getTime())) fail("That timestamp is outside the supported range.");
        const rel = Math.round((ms - Date.now()) / 1000);
        const abs = Math.abs(rel);
        const span = abs < 60 ? `${abs} seconds` : abs < 3600 ? `${Math.round(abs / 60)} minutes` : abs < 86400 ? `${Math.round(abs / 3600)} hours` : `${Math.round(abs / 86400)} days`;
        return [
            { label: "Unix time (seconds)", value: String(Math.floor(ms / 1000)), primary: true },
            { label: "Unix time (milliseconds)", value: String(Math.round(ms)) },
            { label: "ISO 8601 (UTC)", value: d.toISOString(), primary: true },
            { label: "UTC", value: d.toUTCString() },
            { label: "Your local time", value: d.toString() },
            { label: "Relative", value: rel === 0 ? "now" : rel > 0 ? `in ${span}` : `${span} ago` },
        ];
    });
}

// ---------------------------------------------------------------- Grades and shopping

export function finalGrade(fields: Fields): CalcResult {
    return run(() => {
        const current = num(fields, "current", "Current grade (%)", { min: 0, max: 200 });
        const weight = num(fields, "weight", "Final exam weight (%)", { min: 0, max: 100 });
        const target = num(fields, "target", "Target grade (%)", { min: 0, max: 200 });
        if (weight === 0) fail("Final exam weight must be more than 0%.");
        const w = weight / 100;
        const needed = (target - current * (1 - w)) / w;
        const rows: CalcRow[] = [{ label: "Score needed on the final", value: `${fmt(needed, 2)}%`, primary: true }];
        for (const score of [100, 90, 80, 70]) rows.push({ label: `Final grade if you score ${score}%`, value: `${fmt(current * (1 - w) + score * w, 2)}%` });
        return { rows, note: needed > 100 ? "You'd need more than 100% on the final, which may not be possible without extra credit." : needed <= 0 ? "You've already reached your target even with 0% on the final." : undefined };
    });
}

export function unitPrice(fields: Fields): CalcResult {
    return run(() => {
        const items = ["a", "b", "c"]
            .map((k, i) => {
                const price = num(fields, `${k}Price`, `Item ${i + 1} price`, { min: 0, optional: i > 0 });
                const qty = num(fields, `${k}Qty`, `Item ${i + 1} quantity`, { positive: true, optional: i > 0 });
                return { name: `Item ${String.fromCharCode(65 + i)}`, price, qty };
            })
            .filter((x) => Number.isFinite(x.price) && Number.isFinite(x.qty));
        if (items.length < 2) fail("Enter a price and quantity for at least two items.");
        const per = items.map((x) => ({ ...x, unit: x.price / x.qty }));
        const best = per.reduce((a, b) => (b.unit < a.unit ? b : a));
        const worst = per.reduce((a, b) => (b.unit > a.unit ? b : a));
        return [
            { label: "Best value", value: `${best.name} at ${fmt(best.unit, 4)} per unit`, primary: true },
            ...per.map((x) => ({ label: `${x.name} price per unit`, value: fmt(x.unit, 4) })),
            { label: "Savings vs most expensive", value: worst.unit > 0 ? `${fmt(((worst.unit - best.unit) / worst.unit) * 100, 1)}%` : "0%" },
        ];
    });
}
