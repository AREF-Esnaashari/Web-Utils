/** Averages of a list of numbers: mean, median, mode, geometric and harmonic means. */
import type { CalcResult } from "@/lib/finance-calc";
import { fmt, parseNumberList, runCalc, type Fields } from "@/lib/calc-field-parse";

export function mean(values: number[]): number {
    return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function median(values: number[]): number {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** Most frequent values; empty when every value appears once. */
export function modes(values: number[]): number[] {
    const counts = new Map<number, number>();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    const top = Math.max(...counts.values());
    if (top < 2) return [];
    return [...counts].filter(([, count]) => count === top).map(([value]) => value).sort((a, b) => a - b);
}

export function calculateAverage(fields: Fields): CalcResult {
    return runCalc(() => {
        const values = parseNumberList(fields.values, "the numbers");
        const sum = values.reduce((total, value) => total + value, 0);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const found = modes(values);
        const rows = [
            { label: "Mean (average)", value: fmt(sum / values.length, 6), primary: true },
            { label: "Median", value: fmt(median(values), 6) },
            {
                label: "Mode",
                value: found.length === 0 ? "None (no repeats)" : found.length > 5 ? `${found.length} values tie` : found.map((v) => fmt(v, 6)).join(", "),
            },
            { label: "Count", value: String(values.length) },
            { label: "Sum", value: fmt(sum, 6) },
            { label: "Minimum", value: fmt(min, 6) },
            { label: "Maximum", value: fmt(max, 6) },
            { label: "Range", value: fmt(max - min, 6) },
        ];
        if (min > 0) {
            const geo = Math.exp(values.reduce((total, value) => total + Math.log(value), 0) / values.length);
            const harmonic = values.length / values.reduce((total, value) => total + 1 / value, 0);
            rows.push({ label: "Geometric mean", value: fmt(geo, 6) }, { label: "Harmonic mean", value: fmt(harmonic, 6) });
        }
        return {
            ok: true,
            rows,
            note: min > 0 ? undefined : "Geometric and harmonic means are shown only when every value is positive.",
        };
    });
}
