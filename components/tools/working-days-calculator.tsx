"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { workingDays } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "start",
        "label": "Start date",
        "defaultValue": "2025-01-01",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "end",
        "label": "End date",
        "defaultValue": "2025-12-31",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "holidays",
        "label": "Holidays (optional)",
        "defaultValue": "",
        "hint": "Dates separated by commas"
    },
    {
        "id": "weekend",
        "label": "Weekend",
        "defaultValue": "sat-sun",
        "kind": "select",
        "options": [
            {
                "value": "sat-sun",
                "label": "Saturday and Sunday"
            },
            {
                "value": "fri-sat",
                "label": "Friday and Saturday"
            },
            {
                "value": "sun",
                "label": "Sunday only"
            }
        ]
    }
];

export function WorkingDaysCalculatorPage() {
    return <CalculatorTool name="Working Days Calculator" description="Count working days between two dates, excluding weekends and holidays." fields={FIELDS} compute={workingDays} />;
}
