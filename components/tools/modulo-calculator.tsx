"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateModulo } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "a",
        label: "Dividend (a)",
        defaultValue: "-17"
    },
    {
        id: "n",
        label: "Divisor (n)",
        defaultValue: "5"
    }
];

export function ModuloCalculatorPage() {
    return <CalculatorTool name="Modulo Calculator" description="Calculate a mod n with floored, truncated and Euclidean conventions for any whole numbers." fields={FIELDS} compute={calculateModulo} />;
}
