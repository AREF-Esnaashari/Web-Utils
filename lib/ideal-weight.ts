/** Ideal body weight from height with the Devine, Robinson, Miller and Hamwi formulas, plus the BMI 18.5–24.9 range. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

const LB_PER_KG = 2.2046226218;

/** Each formula: base kg at 5 ft plus kg per inch over 5 ft, for male and female. */
export const IBW_FORMULAS: Record<string, { male: [number, number]; female: [number, number]; year: number }> = {
    Devine: { male: [50, 2.3], female: [45.5, 2.3], year: 1974 },
    Robinson: { male: [52, 1.9], female: [49, 1.7], year: 1983 },
    Miller: { male: [56.2, 1.41], female: [53.1, 1.36], year: 1983 },
    Hamwi: { male: [48, 2.7], female: [45.5, 2.2], year: 1964 },
};

export function idealWeights(heightCm: number, sex: "male" | "female"): Record<string, number> {
    const inchesOver5ft = heightCm / 2.54 - 60;
    return Object.fromEntries(Object.entries(IBW_FORMULAS).map(([name, f]) => [name, f[sex][0] + f[sex][1] * inchesOver5ft]));
}

export function calculateIdealWeight(fields: Fields): CalcResult {
    return runCalc(() => {
        const imperial = fields.units === "imperial";
        const sex = fields.sex === "female" ? "female" : "male";
        let cm: number;
        if (imperial) {
            const ft = field(fields, "feet", "Feet", { min: 0, optional: true, max: 8 }) ?? 0;
            const inch = field(fields, "inches", "Inches", { min: 0, optional: true, max: 100 }) ?? 0;
            cm = (ft * 12 + inch) * 2.54;
        } else cm = field(fields, "cm", "Height", { min: 0, exclusiveMin: true, max: 272 });
        if (cm < 137 || cm > 230) return { ok: false, error: "These formulas apply to adults from about 137 cm (4 ft 6 in) to 230 cm (7 ft 6 in) tall." };
        const w = (kg: number) => (imperial ? `${fmt(kg * LB_PER_KG, 1)} lb` : `${fmt(kg, 1)} kg`);
        const ibw = idealWeights(cm, sex);
        const values = Object.values(ibw);
        const avg = values.reduce((s, v) => s + v, 0) / values.length;
        const m = cm / 100;
        const rows = [
            { label: "Average of the four formulas", value: w(avg), primary: true },
            ...Object.entries(ibw).map(([name, kg]) => ({ label: `${name} (${IBW_FORMULAS[name].year})`, value: w(kg) })),
            { label: "Healthy BMI range (18.5–24.9)", value: `${w(18.5 * m * m)} – ${w(24.9 * m * m)}` },
        ];
        if (cm < 152.4) rows.push({ label: "Note", value: "Below 5 ft the formulas extrapolate and are less reliable." });
        return {
            ok: true,
            rows,
            note: "Ideal body weight formulas were made for medication dosing and give one number per height; they ignore muscle, frame and age. The BMI range is a broader guide. Not medical advice.",
        };
    });
}
