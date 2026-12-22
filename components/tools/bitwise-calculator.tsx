"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { bitwise } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "a",
        "label": "A",
        "defaultValue": "12"
    },
    {
        "id": "b",
        "label": "B (or shift amount)",
        "defaultValue": "2"
    },
    {
        "id": "base",
        "label": "Input base",
        "defaultValue": "10",
        "kind": "select",
        "options": [
            {
                "value": "10",
                "label": "Decimal"
            },
            {
                "value": "16",
                "label": "Hex"
            },
            {
                "value": "2",
                "label": "Binary"
            }
        ]
    },
    {
        "id": "bits",
        "label": "Width",
        "defaultValue": "32",
        "kind": "select",
        "options": [
            {
                "value": "8",
                "label": "8-bit"
            },
            {
                "value": "16",
                "label": "16-bit"
            },
            {
                "value": "32",
                "label": "32-bit"
            },
            {
                "value": "64",
                "label": "64-bit"
            }
        ]
    }
];

export function BitwiseCalculatorPage() {
    return <CalculatorTool name="Bitwise Calculator" description="Compute AND, OR, XOR, NOT and bit shifts in decimal, hex and binary." fields={FIELDS} compute={bitwise} />;
}
