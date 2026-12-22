"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { dayOfWeek } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "date",
        "label": "Date",
        "defaultValue": "2000-01-01",
        "hint": "YYYY-MM-DD"
    }
];

export function DayOfWeekFinderPage() {
    return <CalculatorTool name="Day Of Week Finder" description="Find which day of the week any date falls on." fields={FIELDS} compute={dayOfWeek} />;
}
