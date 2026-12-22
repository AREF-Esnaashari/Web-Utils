"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { addSubtractDays } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "date",
        "label": "Start date (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "op",
        "label": "Operation",
        "defaultValue": "add",
        "kind": "select",
        "options": [
            {
                "value": "add",
                "label": "Add"
            },
            {
                "value": "subtract",
                "label": "Subtract"
            }
        ]
    },
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "30"
    },
    {
        "id": "unit",
        "label": "Unit",
        "defaultValue": "days",
        "kind": "select",
        "options": [
            {
                "value": "days",
                "label": "Days"
            },
            {
                "value": "business",
                "label": "Business days (Mon–Fri)"
            },
            {
                "value": "weeks",
                "label": "Weeks"
            },
            {
                "value": "months",
                "label": "Months"
            },
            {
                "value": "years",
                "label": "Years"
            }
        ]
    }
];

export function AddSubtractDaysPage() {
    return <CalculatorTool name="Add Subtract Days" description="Add or subtract days, weeks, months, years or business days from a date." fields={FIELDS} compute={addSubtractDays} />;
}
