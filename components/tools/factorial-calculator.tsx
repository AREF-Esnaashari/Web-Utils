"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateFactorial } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "n",
        label: "n",
        defaultValue: "20"
    }
];

export function FactorialCalculatorPage() {
    return <CalculatorTool name="Factorial Calculator" description="Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts." fields={FIELDS} compute={calculateFactorial} />;
}
