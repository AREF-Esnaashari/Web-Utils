/** Percentage calculator: five common percentage questions, one per mode. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

export type PercentageMode = "of" | "what" | "change" | "increase" | "decrease" | "difference";

export function calculatePercentage(fields: Fields): CalcResult {
    return runCalc(() => {
        const mode = (fields.mode ?? "of") as PercentageMode;
        switch (mode) {
            case "of": {
                const p = field(fields, "ofPercent", "Percentage");
                const base = field(fields, "ofValue", "Value");
                const result = (p / 100) * base;
                return {
                    ok: true,
                    rows: [
                        { label: `${fmt(p)}% of ${fmt(base)}`, value: fmt(result, 6), primary: true },
                        { label: "Remaining", value: fmt(base - result, 6) },
                    ],
                    note: "Result = Percentage ÷ 100 × Value.",
                };
            }
            case "what": {
                const part = field(fields, "whatPart", "Part");
                const whole = field(fields, "whatWhole", "Whole");
                if (whole === 0) return { ok: false, error: "The whole can't be 0: a percentage of nothing is undefined." };
                const p = (part / whole) * 100;
                return {
                    ok: true,
                    rows: [
                        { label: `${fmt(part)} is this % of ${fmt(whole)}`, value: `${fmt(p, 4)}%`, primary: true },
                        { label: "As a fraction", value: fmt(part / whole, 6) },
                    ],
                    note: "Percentage = Part ÷ Whole × 100.",
                };
            }
            case "change": {
                const from = field(fields, "changeFrom", "Original value");
                const to = field(fields, "changeTo", "New value");
                if (from === 0) return { ok: false, error: "The original value can't be 0: change from zero has no percentage." };
                const diff = to - from;
                const p = (diff / Math.abs(from)) * 100;
                return {
                    ok: true,
                    rows: [
                        { label: p >= 0 ? "Percentage increase" : "Percentage decrease", value: `${fmt(Math.abs(p), 4)}%`, primary: true },
                        { label: "Change", value: `${diff >= 0 ? "+" : ""}${fmt(diff, 6)}` },
                        { label: "Signed change", value: `${p >= 0 ? "+" : ""}${fmt(p, 4)}%` },
                    ],
                    note: "Change % = (New − Original) ÷ |Original| × 100.",
                };
            }
            case "increase":
            case "decrease": {
                const value = field(fields, "adjValue", "Value");
                const p = field(fields, "adjPercent", "Percentage", { min: 0 });
                const amount = (p / 100) * value;
                const result = mode === "increase" ? value + amount : value - amount;
                return {
                    ok: true,
                    rows: [
                        { label: `${fmt(value)} ${mode === "increase" ? "+" : "−"} ${fmt(p)}%`, value: fmt(result, 6), primary: true },
                        { label: mode === "increase" ? "Amount added" : "Amount removed", value: fmt(amount, 6) },
                    ],
                };
            }
            case "difference": {
                const a = field(fields, "diffA", "First value");
                const b = field(fields, "diffB", "Second value");
                const mean = (Math.abs(a) + Math.abs(b)) / 2;
                if (mean === 0) return { ok: false, error: "Both values are 0, so there is no percentage difference." };
                return {
                    ok: true,
                    rows: [
                        { label: "Percentage difference", value: `${fmt((Math.abs(a - b) / mean) * 100, 4)}%`, primary: true },
                        { label: "Absolute difference", value: fmt(Math.abs(a - b), 6) },
                    ],
                    note: "Difference % = |A − B| ÷ ((|A| + |B|) ÷ 2) × 100. It is symmetric, unlike percentage change.",
                };
            }
            default:
                return { ok: false, error: "Choose a calculation." };
        }
    });
}
