"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { durationCalc } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "start",
        "label": "Start time",
        "defaultValue": "09:00",
        "hint": "24-hour or am/pm"
    },
    {
        "id": "end",
        "label": "End time",
        "defaultValue": "17:30"
    },
    {
        "id": "break",
        "label": "Break (minutes)",
        "defaultValue": "30"
    }
];

export function DurationCalculatorPage() {
    return <CalculatorTool name="Duration Calculator" description="Find the time between two clock times, minus breaks." fields={FIELDS} compute={durationCalc} />;
}
