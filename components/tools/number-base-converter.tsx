"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { numberBase } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Number",
        "defaultValue": "255"
    },
    {
        "id": "base",
        "label": "Input base",
        "defaultValue": "10",
        "kind": "select",
        "options": [
            {
                "value": "2",
                "label": "Binary (2)"
            },
            {
                "value": "8",
                "label": "Octal (8)"
            },
            {
                "value": "10",
                "label": "Decimal (10)"
            },
            {
                "value": "16",
                "label": "Hex (16)"
            },
            {
                "value": "36",
                "label": "Base 36"
            }
        ]
    },
    {
        "id": "to",
        "label": "Extra output base (optional)",
        "defaultValue": "",
        "hint": "Any base from 2 to 36"
    }
];

export function NumberBaseConverterPage() {
    return <CalculatorTool name="Number Base Converter" description="Convert numbers between binary, octal, decimal, hex and any base from 2 to 36." fields={FIELDS} compute={numberBase} />;
}
