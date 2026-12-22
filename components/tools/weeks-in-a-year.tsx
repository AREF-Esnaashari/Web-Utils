"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { weeksInYear } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "year",
        "label": "Year (empty = this year)",
        "defaultValue": ""
    }
];

export function WeeksInAYearPage() {
    return <CalculatorTool name="Weeks In A Year" description="Find how many ISO weeks, days and weekdays a year has." fields={FIELDS} compute={weeksInYear} />;
}
