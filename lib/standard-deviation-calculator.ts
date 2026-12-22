/** Sample and population standard deviation and variance of a list of numbers. */
import type { CalcResult } from "@/lib/finance-calc";
import { mean } from "@/lib/average-calculator";
import { fmt, parseNumberList, runCalc, type Fields } from "@/lib/calc-field-parse";

export function sumSquaredDeviations(values: number[]): number {
    const m = mean(values);
    return values.reduce((sum, value) => sum + (value - m) ** 2, 0);
}

export function standardDeviation(values: number[], kind: "sample" | "population"): number {
    const divisor = kind === "sample" ? values.length - 1 : values.length;
    return Math.sqrt(sumSquaredDeviations(values) / divisor);
}

export function calculateStandardDeviation(fields: Fields): CalcResult {
    return runCalc(() => {
        const values = parseNumberList(fields.values, "the data set");
        const kind = fields.kind === "population" ? "population" : "sample";
        const n = values.length;
        if (kind === "sample" && n < 2) {
            return { ok: false, error: "Sample standard deviation needs at least two values. Add more, or choose population." };
        }
        const m = mean(values);
        const ss = sumSquaredDeviations(values);
        const variance = ss / (kind === "sample" ? n - 1 : n);
        const sd = Math.sqrt(variance);
        const rows = [
            { label: `${kind === "sample" ? "Sample" : "Population"} standard deviation`, value: fmt(sd, 6), primary: true },
            { label: `${kind === "sample" ? "Sample" : "Population"} variance`, value: fmt(variance, 6) },
            { label: "Mean", value: fmt(m, 6) },
            { label: "Count", value: String(n) },
            { label: "Sum of squared deviations", value: fmt(ss, 6) },
        ];
        if (kind === "sample") rows.push({ label: "Population standard deviation", value: fmt(Math.sqrt(ss / n), 6) });
        else if (n > 1) rows.push({ label: "Sample standard deviation", value: fmt(Math.sqrt(ss / (n - 1)), 6) });
        if (n > 1) rows.push({ label: "Standard error of the mean", value: fmt(standardDeviation(values, "sample") / Math.sqrt(n), 6) });
        if (m !== 0) rows.push({ label: "Coefficient of variation", value: `${fmt((sd / Math.abs(m)) * 100, 4)}%` });
        return {
            ok: true,
            rows,
            note:
                kind === "sample"
                    ? "Sample: divides by n − 1 (Bessel's correction). Use it when the data is a sample from a larger group."
                    : "Population: divides by n. Use it when the data is the whole group.",
        };
    });
}
