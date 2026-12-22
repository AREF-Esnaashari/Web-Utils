"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unixTimestamp } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Timestamp or date (empty = now)",
        "defaultValue": "",
        "hint": "e.g. 1700000000, 1700000000000 or 2025-03-14T12:00:00Z"
    },
    {
        "id": "unit",
        "label": "Timestamp unit",
        "defaultValue": "auto",
        "kind": "select",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "s",
                "label": "Seconds"
            },
            {
                "value": "ms",
                "label": "Milliseconds"
            }
        ]
    }
];

export function TimestampConverterPage() {
    return <CalculatorTool name="Timestamp Converter" description="Convert Unix timestamps to readable dates and dates to timestamps." fields={FIELDS} compute={unixTimestamp} />;
}
