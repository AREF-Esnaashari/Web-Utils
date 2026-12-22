"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { dateFormats } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "date",
        "label": "Date",
        "defaultValue": "2025-03-14 15:30",
        "hint": "Most formats work: 03/14/2025, 14.03.2025, 1741966200"
    },
    {
        "id": "order",
        "label": "Ambiguous dates are",
        "defaultValue": "mdy",
        "kind": "select",
        "options": [
            {
                "value": "mdy",
                "label": "Month/Day/Year"
            },
            {
                "value": "dmy",
                "label": "Day/Month/Year"
            }
        ]
    }
];

export function DateFormatConverterPage() {
    return <CalculatorTool name="Date Format Converter" description="Convert a date into ISO 8601, US, European, Unix, Excel and other formats." fields={FIELDS} compute={dateFormats} />;
}
