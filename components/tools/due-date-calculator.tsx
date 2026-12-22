"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { dueDate } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "lmp",
        "label": "First day of last period",
        "defaultValue": "2025-01-01",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "cycle",
        "label": "Cycle length (days)",
        "defaultValue": "28"
    }
];

export function DueDateCalculatorPage() {
    return <CalculatorTool name="Due Date Calculator" description="Estimate a pregnancy due date from the last period and cycle length." fields={FIELDS} compute={dueDate} />;
}
