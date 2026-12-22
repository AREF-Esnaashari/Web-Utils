"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { bigNumber } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "a",
        "label": "First number",
        "defaultValue": "123456789012345678901234567890"
    },
    {
        "id": "op",
        "label": "Operation",
        "defaultValue": "multiply",
        "kind": "select",
        "options": [
            {
                "value": "add",
                "label": "Add (+)"
            },
            {
                "value": "subtract",
                "label": "Subtract (−)"
            },
            {
                "value": "multiply",
                "label": "Multiply (×)"
            },
            {
                "value": "divide",
                "label": "Divide (÷, integer)"
            },
            {
                "value": "mod",
                "label": "Remainder (mod)"
            },
            {
                "value": "power",
                "label": "Power (^)"
            },
            {
                "value": "gcd",
                "label": "Greatest common divisor"
            }
        ]
    },
    {
        "id": "b",
        "label": "Second number",
        "defaultValue": "987654321"
    }
];

export function BigNumberCalculatorPage() {
    return <CalculatorTool name="Big Number Calculator" description="Add, subtract, multiply, divide and raise huge integers exactly." fields={FIELDS} compute={bigNumber} />;
}
