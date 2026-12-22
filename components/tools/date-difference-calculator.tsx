"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { dateDifference } from "@/lib/everyday-calc";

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
        "id": "include",
        "label": "Include end date",
        "defaultValue": "false",
        "kind": "select",
        "options": [
            {
                "value": "false",
                "label": "No"
            },
            {
                "value": "true",
                "label": "Yes"
            }
        ]
    }
];

export function DateDifferenceCalculatorPage() {
    return <CalculatorTool name="Date Difference Calculator" description="Count the days, weeks, months and weekdays between two dates." fields={FIELDS} compute={dateDifference} />;
}
