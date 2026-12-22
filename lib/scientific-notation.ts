/** Convert numbers between decimal, scientific, E and engineering notation. */
import type { CalcResult } from "@/lib/finance-calc";
import {
    countSignificantFigures,
    formatENotation,
    formatScientific,
    magnitude,
    parseDecimal,
    roundToSignificant,
    superscript,
    toPlain,
    toScientific,
    type Decimal,
} from "@/lib/decimal-string";

type Fields = Record<string, string>;

const SI_PREFIX: Record<number, string> = {
    [-24]: "y (yocto)",
    [-21]: "z (zepto)",
    [-18]: "a (atto)",
    [-15]: "f (femto)",
    [-12]: "p (pico)",
    [-9]: "n (nano)",
    [-6]: "µ (micro)",
    [-3]: "m (milli)",
    0: "none",
    3: "k (kilo)",
    6: "M (mega)",
    9: "G (giga)",
    12: "T (tera)",
    15: "P (peta)",
    18: "E (exa)",
    21: "Z (zetta)",
    24: "Y (yotta)",
};

/** Engineering notation: exponent a multiple of 3, 1–3 digits before the point. */
export function toEngineering(d: Decimal, significant: number): { mantissa: string; exponent: number; negative: boolean } {
    const sci = toScientific(d, significant);
    const exponent = Math.floor(sci.exponent / 3) * 3;
    const intDigits = sci.exponent - exponent + 1;
    const digits = sci.mantissa.replace(".", "").padEnd(intDigits, "0");
    const mantissa = digits.length > intDigits ? `${digits.slice(0, intDigits)}.${digits.slice(intDigits)}` : digits;
    return { mantissa, exponent, negative: sci.negative };
}

export function calculateScientificNotation(fields: Fields): CalcResult {
    try {
        const parsed = parseDecimal(fields.value);
        if (!parsed) return { ok: false, error: "Enter a number, for example 123000, 0.00042 or 6.02e23." };
        const rawSig = (fields.sigFigs ?? "").trim();
        let value: Decimal = parsed;
        let sig = countSignificantFigures(parsed).count;
        if (rawSig !== "") {
            const n = Number(rawSig);
            if (!Number.isInteger(n) || n < 1 || n > 100) {
                return { ok: false, error: "Significant figures must be a whole number from 1 to 100, or blank." };
            }
            sig = n;
            value = roundToSignificant(parsed, n);
        }
        const sci = toScientific(value, sig);
        const eng = toEngineering(value, sig);
        return {
            ok: true,
            rows: [
                { label: "Scientific notation", value: formatScientific(sci), primary: true },
                { label: "E notation", value: formatENotation(sci) },
                { label: "Plain text form", value: `${sci.negative ? "-" : ""}${sci.mantissa} x 10^${sci.exponent}` },
                {
                    label: "Engineering notation",
                    value: `${eng.negative ? "-" : ""}${eng.mantissa} × 10${superscript(eng.exponent)}`,
                },
                { label: "SI prefix", value: SI_PREFIX[eng.exponent] ?? "—" },
                { label: "Decimal form", value: toPlain(value) },
                { label: "Order of magnitude", value: String(magnitude(value)) },
                { label: "Significant figures", value: String(sig) },
            ],
            note: "Significant zeros you type (1.50, 2.000e3) are kept; trailing zeros in whole numbers like 1200 are treated as not significant.",
        };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
}
