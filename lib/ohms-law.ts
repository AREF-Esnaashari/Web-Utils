/** Ohm's law and the power formula: give any two of V, I, R, P to get the rest. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmtSi, runCalc, type Fields } from "@/lib/calc-field-parse";

export type OhmsPair = "VI" | "VR" | "IR" | "PV" | "PI" | "PR";

const LABELS = { V: "Voltage (V)", I: "Current (A)", R: "Resistance (Ω)", P: "Power (W)" } as const;

export function solveOhms(pair: OhmsPair, a: number, b: number): { V: number; I: number; R: number; P: number } {
    switch (pair) {
        case "VI":
            return { V: a, I: b, R: a / b, P: a * b };
        case "VR":
            return { V: a, R: b, I: a / b, P: (a * a) / b };
        case "IR":
            return { I: a, R: b, V: a * b, P: a * a * b };
        case "PV":
            return { P: a, V: b, I: a / b, R: (b * b) / a };
        case "PI":
            return { P: a, I: b, V: a / b, R: a / (b * b) };
        case "PR":
            return { P: a, R: b, V: Math.sqrt(a * b), I: Math.sqrt(a / b) };
    }
}

export function calculateOhmsLaw(fields: Fields): CalcResult {
    return runCalc(() => {
        const pair = (["VI", "VR", "IR", "PV", "PI", "PR"].includes(fields.known ?? "") ? fields.known : "VI") as OhmsPair;
        const [ka, kb] = pair.split("") as (keyof typeof LABELS)[];
        const read = (key: keyof typeof LABELS) =>
            field(fields, key, LABELS[key], { min: 0, exclusiveMin: true });
        const a = read(ka);
        const b = read(kb);
        const out = solveOhms(pair, a, b);
        return {
            ok: true,
            rows: [
                { label: "Voltage", value: fmtSi(out.V, "V"), primary: !pair.includes("V") },
                { label: "Current", value: fmtSi(out.I, "A"), primary: !pair.includes("I") },
                { label: "Resistance", value: fmtSi(out.R, "Ω"), primary: !pair.includes("R") },
                { label: "Power", value: fmtSi(out.P, "W"), primary: !pair.includes("P") },
            ],
            note: "V = I × R and P = V × I. Values are for DC or resistive AC (RMS) circuits.",
        };
    });
}
