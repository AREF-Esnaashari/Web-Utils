"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { finalGrade } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "current",
        "label": "Current grade (%)",
        "defaultValue": "85"
    },
    {
        "id": "weight",
        "label": "Final exam weight (%)",
        "defaultValue": "30"
    },
    {
        "id": "target",
        "label": "Target grade (%)",
        "defaultValue": "90"
    }
];

export function FinalGradeCalculatorPage() {
    return <CalculatorTool name="Final Grade Calculator" description="Find the score you need on a final exam to reach a target grade." fields={FIELDS} compute={finalGrade} />;
}
