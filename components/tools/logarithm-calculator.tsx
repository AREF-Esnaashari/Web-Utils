"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateLogarithm } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "x",
        label: "Number",
        defaultValue: "1000"
    },
    {
        id: "base",
        label: "Base",
        defaultValue: "10"
    }
];

export function LogarithmCalculatorPage() {
    return <CalculatorTool name="Logarithm Calculator" description="Calculate the logarithm of a number in any base, plus natural log, log10 and log2." fields={FIELDS} compute={calculateLogarithm} />;
}
