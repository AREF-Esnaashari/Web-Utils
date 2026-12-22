/**
 * Exact decimal arithmetic on typed-in numbers: parse "1.50", "-3.2e-4" or
 * "6.02 × 10^23" without floating-point error, round to any multiple with
 * several rounding modes, and format as plain or scientific notation.
 */

/** value = coef × 10^scale */
export interface Decimal {
    coef: bigint;
    scale: number;
}

export interface ParsedDecimal extends Decimal {
    /** Mantissa digits as typed, without sign or point (e.g. "0150" for "01.50"). */
    digits: string;
    /** Number of digits typed after the decimal point. */
    fracLength: number;
    hasPoint: boolean;
    hasExponent: boolean;
}

export const MAX_EXPONENT = 1000;

const ZERO = BigInt(0);
const ONE = BigInt(1);
const TWO = BigInt(2);
const TEN = BigInt(10);

export function pow10(k: number): bigint {
    return TEN ** BigInt(k);
}

const PATTERN = /^([+-]?)(\d*)(?:\.(\d*))?(?:(?:e|[x×*·]10\^?)([+-]?\d+))?$/i;

/** Parse a decimal number. Returns null for blank input; throws Error with a readable message when invalid. */
export function parseDecimal(raw: string | undefined): ParsedDecimal | null {
    const text = (raw ?? "")
        .replace(/[\s,_]/g, "")
        .replace(/\u2212/g, "-")
        .replace(/\*\*/g, "^");
    if (text === "") return null;
    const match = PATTERN.exec(text);
    if (!match || (match[2] === "" && (match[3] ?? "") === "")) {
        throw new Error(`"${raw?.trim()}" is not a number. Try 1234.5, 1.2345e3 or 1.2345 × 10^3.`);
    }
    const [, sign, int, frac = "", exp] = match;
    const exponent = exp === undefined ? 0 : Number(exp);
    if (Math.abs(exponent) > MAX_EXPONENT) throw new Error(`The exponent must be between -${MAX_EXPONENT} and ${MAX_EXPONENT}.`);
    const digits = int + frac;
    let coef = BigInt(digits || "0");
    if (sign === "-") coef = -coef;
    return { coef, scale: exponent - frac.length, digits, fracLength: frac.length, hasPoint: text.includes("."), hasExponent: exp !== undefined };
}

function abs(value: bigint): bigint {
    return value < ZERO ? -value : value;
}

/** Order of magnitude: the power of ten of the leading digit. Zero has magnitude 0. */
export function magnitude(d: Decimal): number {
    if (d.coef === ZERO) return 0;
    return abs(d.coef).toString().length - 1 + d.scale;
}

/** Plain decimal string, keeping the given scale (so 2.50 stays "2.50"). */
export function toPlain(d: Decimal): string {
    const negative = d.coef < ZERO;
    let s = abs(d.coef).toString();
    if (d.scale >= 0) {
        s = d.coef === ZERO ? "0" : s + "0".repeat(d.scale);
    } else {
        const places = -d.scale;
        s = s.padStart(places + 1, "0");
        s = `${s.slice(0, s.length - places)}.${s.slice(s.length - places)}`;
    }
    return negative ? `-${s}` : s;
}

/** Drop trailing zeros from the coefficient without changing the value. */
export function normalize(d: Decimal): Decimal {
    if (d.coef === ZERO) return { coef: ZERO, scale: 0 };
    let { coef, scale } = d;
    while (coef % TEN === ZERO) {
        coef /= TEN;
        scale += 1;
    }
    return { coef, scale };
}

export function subtract(a: Decimal, b: Decimal): Decimal {
    const scale = Math.min(a.scale, b.scale);
    return { coef: a.coef * pow10(a.scale - scale) - b.coef * pow10(b.scale - scale), scale };
}

export function compare(a: Decimal, b: Decimal): number {
    const diff = subtract(a, b).coef;
    return diff === ZERO ? 0 : diff < ZERO ? -1 : 1;
}

export type RoundingMode = "halfUp" | "halfDown" | "halfEven" | "ceiling" | "floor" | "up" | "down";

export const ROUNDING_MODES: { value: RoundingMode; label: string }[] = [
    { value: "halfUp", label: "Half up (away from zero)" },
    { value: "halfEven", label: "Half to even (banker's rounding)" },
    { value: "halfDown", label: "Half down (toward zero)" },
    { value: "ceiling", label: "Ceiling (always up)" },
    { value: "floor", label: "Floor (always down)" },
    { value: "up", label: "Away from zero" },
    { value: "down", label: "Truncate (toward zero)" },
];

/** Round x to the nearest multiple of a positive step, exactly. Result scale equals the step's scale. */
export function roundToMultiple(x: Decimal, step: Decimal, mode: RoundingMode): Decimal {
    if (step.coef <= ZERO) throw new Error("The rounding step must be greater than 0.");
    const n = x.scale >= step.scale ? x.coef * pow10(x.scale - step.scale) : x.coef;
    const den = x.scale >= step.scale ? step.coef : step.coef * pow10(step.scale - x.scale);
    let q = n / den;
    const r = n % den;
    if (r !== ZERO) {
        const sign = n < ZERO ? -ONE : ONE;
        const half = TWO * abs(r) - den; // <0 below half, 0 tie, >0 above
        const isOdd = abs(q) % TWO === ONE;
        const awayFromZero =
            mode === "up" ||
            (mode === "halfUp" && half >= ZERO) ||
            (mode === "halfDown" && half > ZERO) ||
            (mode === "halfEven" && (half > ZERO || (half === ZERO && isOdd))) ||
            (mode === "ceiling" && sign > ZERO) ||
            (mode === "floor" && sign < ZERO);
        if (awayFromZero) q += sign;
    }
    return { coef: q * step.coef, scale: step.scale };
}

/** Round to a number of decimal places (negative places round to tens, hundreds, ...). */
export function roundToPlaces(x: Decimal, places: number, mode: RoundingMode): Decimal {
    return roundToMultiple(x, { coef: ONE, scale: -places }, mode);
}

/** Round to n significant figures (half up). The result coefficient has exactly n digits. */
export function roundToSignificant(x: Decimal, n: number, mode: RoundingMode = "halfUp"): Decimal {
    if (x.coef === ZERO) return { coef: ZERO, scale: -(n - 1) };
    const rounded = roundToMultiple(x, { coef: ONE, scale: magnitude(x) - n + 1 }, mode);
    if (abs(rounded.coef).toString().length > n) return { coef: rounded.coef / TEN, scale: rounded.scale + 1 };
    return rounded;
}

export interface Scientific {
    negative: boolean;
    mantissa: string;
    exponent: number;
}

/**
 * Scientific form with `significant` mantissa digits (padded with zeros), or
 * with trailing zeros dropped when omitted.
 */
export function toScientific(d: Decimal, significant?: number): Scientific {
    const value = significant === undefined ? normalize(d) : d;
    const negative = value.coef < ZERO;
    let digits = value.coef === ZERO ? "0" : abs(value.coef).toString();
    const exponent = value.coef === ZERO ? 0 : magnitude(value);
    if (significant !== undefined) digits = digits.slice(0, significant).padEnd(significant, "0");
    const mantissa = digits.length > 1 ? `${digits[0]}.${digits.slice(1)}` : digits;
    return { negative, mantissa, exponent };
}

const SUPERSCRIPT: Record<string, string> = {
    "-": "⁻",
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
};

export function superscript(n: number): string {
    return String(n)
        .split("")
        .map((ch) => SUPERSCRIPT[ch] ?? ch)
        .join("");
}

export function formatScientific(s: Scientific): string {
    return `${s.negative ? "-" : ""}${s.mantissa} × 10${superscript(s.exponent)}`;
}

export function formatENotation(s: Scientific): string {
    return `${s.negative ? "-" : ""}${s.mantissa}e${s.exponent >= 0 ? "+" : ""}${s.exponent}`;
}

export interface SignificantCount {
    count: number;
    /** For whole numbers with trailing zeros (1200), the count if those zeros are significant. */
    maxCount?: number;
    /** Index range in `digits` of the significant digits (start inclusive, end exclusive). */
    start: number;
    end: number;
}

/**
 * Count significant figures by the usual rules: leading zeros never count,
 * zeros between digits always count, trailing zeros count after a decimal
 * point or in a scientific mantissa, and are ambiguous in whole numbers.
 */
export function countSignificantFigures(p: ParsedDecimal): SignificantCount {
    const { digits } = p;
    const start = digits.search(/[1-9]/);
    if (start === -1) {
        // Zero: "0" has one significant figure; "0.00" is read as precise to its decimal places.
        const places = Math.max(1, p.fracLength);
        return { count: places, start: Math.max(0, digits.length - places), end: digits.length };
    }
    if (p.hasPoint || p.hasExponent) return { count: digits.length - start, start, end: digits.length };
    const end = digits.replace(/0+$/, "").length;
    const count = end - start;
    const maxCount = digits.length - start;
    return maxCount > count ? { count, maxCount, start, end } : { count, start, end };
}
