/** Body mass index for adults, metric or imperial, with WHO weight categories. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

const LB_PER_KG = 2.2046226218;

export function bmiCategory(bmi: number): string {
    if (bmi < 16) return "Underweight (severe)";
    if (bmi < 17) return "Underweight (moderate)";
    if (bmi < 18.5) return "Underweight (mild)";
    if (bmi < 25) return "Healthy weight";
    if (bmi < 30) return "Overweight";
    if (bmi < 35) return "Obesity class I";
    if (bmi < 40) return "Obesity class II";
    return "Obesity class III";
}

export function calculateBmi(fields: Fields): CalcResult {
    return runCalc(() => {
        const imperial = fields.units === "imperial";
        let kg: number;
        let meters: number;
        if (imperial) {
            const lb = field(fields, "pounds", "Weight", { min: 0, exclusiveMin: true, max: 2000 });
            const ft = field(fields, "feet", "Feet", { min: 0, optional: true, max: 9 }) ?? 0;
            const inch = field(fields, "inches", "Inches", { min: 0, optional: true, max: 120 }) ?? 0;
            const totalIn = ft * 12 + inch;
            if (totalIn <= 0) return { ok: false, error: "Enter your height in feet and inches." };
            kg = lb / LB_PER_KG;
            meters = totalIn * 0.0254;
        } else {
            kg = field(fields, "kg", "Weight", { min: 0, exclusiveMin: true, max: 1000 });
            meters = field(fields, "cm", "Height", { min: 0, exclusiveMin: true, max: 300 }) / 100;
        }
        if (meters < 0.5) return { ok: false, error: "Height looks too small. Check the height and its unit." };
        const bmi = kg / meters ** 2;
        const lowKg = 18.5 * meters ** 2;
        const highKg = 24.9 * meters ** 2;
        const weight = (value: number) => (imperial ? `${fmt(value * LB_PER_KG, 1)} lb` : `${fmt(value, 1)} kg`);
        const rows = [
            { label: "BMI", value: fmt(bmi, 1), primary: true },
            { label: "Category", value: bmiCategory(bmi), primary: true },
            { label: "Healthy weight for your height", value: `${weight(lowKg)} – ${weight(highKg)}` },
            { label: "BMI Prime", value: fmt(bmi / 25, 2) },
        ];
        if (bmi < 18.5) rows.push({ label: "To reach BMI 18.5", value: `gain ${weight(lowKg - kg)}` });
        else if (bmi >= 25) rows.push({ label: "To reach BMI 24.9", value: `lose ${weight(kg - highKg)}` });
        return {
            ok: true,
            rows,
            note: "BMI = weight (kg) ÷ height (m)². Categories are the WHO adult ranges; BMI does not account for muscle, age or body shape and is not a diagnosis.",
        };
    });
}
