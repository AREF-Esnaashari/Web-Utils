/** Weighted mean of value/weight pairs, one pair per line. */
import type { CalcResult } from "@/lib/finance-calc";
import { fail, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

export interface WeightedPair {
    value: number;
    weight: number;
}

/** Parse lines such as "85, 30%", "90 2" or "72:1". A missing weight counts as 1. */
export function parseWeightedPairs(raw: string | undefined): WeightedPair[] {
    const pairs: WeightedPair[] = [];
    (raw ?? "").split(/\r?\n/).forEach((line, index) => {
        const text = line.trim();
        if (!text) return;
        const parts = text.split(/\s*[,;:\t]\s*|\s+/).filter(Boolean);
        if (parts.length > 2) fail(`Line ${index + 1}: use "value, weight" with exactly two numbers.`);
        const value = Number(parts[0]);
        const weight = parts.length === 2 ? Number(parts[1].replace(/%$/, "")) : 1;
        if (!Number.isFinite(value)) fail(`Line ${index + 1}: "${parts[0]}" is not a number.`);
        if (!Number.isFinite(weight)) fail(`Line ${index + 1}: weight "${parts[1]}" is not a number.`);
        if (weight < 0) fail(`Line ${index + 1}: weights can't be negative.`);
        pairs.push({ value, weight });
    });
    if (pairs.length === 0) fail("Enter at least one value and weight, one pair per line.");
    return pairs;
}

export function calculateWeightedAverage(fields: Fields): CalcResult {
    return runCalc(() => {
        const pairs = parseWeightedPairs(fields.pairs);
        const totalWeight = pairs.reduce((sum, pair) => sum + pair.weight, 0);
        if (totalWeight === 0) return { ok: false, error: "The weights add up to 0. Give at least one value a positive weight." };
        const products = pairs.reduce((sum, pair) => sum + pair.value * pair.weight, 0);
        const plain = pairs.reduce((sum, pair) => sum + pair.value, 0) / pairs.length;
        return {
            ok: true,
            rows: [
                { label: "Weighted average", value: fmt(products / totalWeight, 6), primary: true },
                { label: "Sum of weights", value: fmt(totalWeight, 6) },
                { label: "Sum of value × weight", value: fmt(products, 6) },
                { label: "Pairs", value: String(pairs.length) },
                { label: "Unweighted mean", value: fmt(plain, 6) },
            ],
            note: "Weighted average = Σ(value × weight) ÷ Σ(weight). Weights don't need to add up to 100.",
        };
    });
}
