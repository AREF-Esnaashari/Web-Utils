"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { proportionCalc } from "@/lib/math-solvers";

const FIELDS: CalculatorField[] = [
    {
        "id": "a",
        "label": "A",
        "defaultValue": "3"
    },
    {
        "id": "b",
        "label": "B",
        "defaultValue": "4"
    },
    {
        "id": "c",
        "label": "C",
        "defaultValue": "9"
    },
    {
        "id": "d",
        "label": "D",
        "defaultValue": ""
    }
];

export function ProportionCalculatorPage() {
    return <CalculatorTool name="Proportion Calculator" description="Solve A/B = C/D for the missing value." fields={FIELDS} compute={proportionCalc} />;
}
