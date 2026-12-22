"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { probability } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "a",
        "label": "P(A)",
        "defaultValue": "0.5",
        "hint": "From 0 to 1"
    },
    {
        "id": "b",
        "label": "P(B)",
        "defaultValue": "0.3",
        "hint": "From 0 to 1"
    }
];

export function ProbabilityCalculatorPage() {
    return <CalculatorTool name="Probability Calculator" description="Calculate and, or, not and either-or probabilities of two independent events." fields={FIELDS} compute={probability} />;
}
