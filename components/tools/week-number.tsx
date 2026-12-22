"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { weekNumber } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "date",
        "label": "Date (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    }
];

export function WeekNumberPage() {
    return <CalculatorTool name="Week Number" description="Find the ISO 8601 week number of any date." fields={FIELDS} compute={weekNumber} />;
}
