"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { exponentRoot } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "base",
        "label": "Base (x)",
        "defaultValue": "2"
    },
    {
        "id": "exponent",
        "label": "Exponent or root (n)",
        "defaultValue": "10"
    }
];

export function ExponentRootCalculatorPage() {
    return <CalculatorTool name="Exponent Root Calculator" description="Calculate powers, nth roots, square and cube roots." fields={FIELDS} compute={exponentRoot} />;
}
