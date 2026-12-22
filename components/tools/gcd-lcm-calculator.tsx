"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateGcdLcm } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "numbers",
        label: "Numbers",
        defaultValue: "12, 18, 30",
        kind: "textarea",
        hint: "Separate with commas, spaces or new lines."
    }
];

export function GcdLcmCalculatorPage() {
    return <CalculatorTool name="GCD and LCM Calculator" description="Find the greatest common divisor and least common multiple of two or more whole numbers." fields={FIELDS} compute={calculateGcdLcm} />;
}
