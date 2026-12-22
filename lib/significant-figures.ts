/** Count significant figures in a number and round it to a chosen number of them. */
import type { CalcResult } from "@/lib/finance-calc";
import {
    countSignificantFigures,
    formatScientific,
    parseDecimal,
    roundToSignificant,
    toPlain,
    toScientific,
} from "@/lib/decimal-string";

type Fields = Record<string, string>;

export function calculateSignificantFigures(fields: Fields): CalcResult {
    try {
        const parsed = parseDecimal(fields.value);
        if (!parsed) return { ok: false, error: "Enter a number, for example 0.004050, 1200 or 6.020e23." };
        const counted = countSignificantFigures(parsed);
        const significantDigits = parsed.digits.slice(counted.start, counted.end) || "0";
        const rows = [
            {
                label: "Significant figures",
                value: counted.maxCount ? `${counted.count} (up to ${counted.maxCount})` : String(counted.count),
                primary: true,
            },
            { label: "Significant digits", value: significantDigits.split("").join(" ") },
            { label: "Decimal places", value: String(Math.max(0, -parsed.scale)) },
        ];
        const rawN = (fields.roundTo ?? "").trim();
        if (rawN !== "") {
            const n = Number(rawN);
            if (!Number.isInteger(n) || n < 1 || n > 100) {
                return { ok: false, error: "Round to must be a whole number of significant figures from 1 to 100, or blank." };
            }
            const rounded = roundToSignificant(parsed, n);
            rows.push(
                { label: `Rounded to ${n} s.f.`, value: toPlain(rounded), primary: true },
                { label: `In scientific notation`, value: formatScientific(toScientific(rounded, n)) },
            );
        }
        const notes = [
            "Leading zeros never count; zeros between digits always count; trailing zeros count after a decimal point.",
        ];
        if (counted.maxCount) {
            notes.push(
                "Trailing zeros in a whole number are ambiguous: write it with a decimal point (1200.) or in scientific notation to show they are significant.",
            );
        }
        return { ok: true, rows, note: notes.join(" ") };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
}
