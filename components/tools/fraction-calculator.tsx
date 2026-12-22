"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { fractionCalc } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "a",
        "label": "First fraction",
        "defaultValue": "1/2"
    },
    {
        "id": "op",
        "label": "Operation",
        "defaultValue": "add",
        "kind": "select",
        "options": [
            {
                "value": "add",
                "label": "+"
            },
            {
                "value": "subtract",
                "label": "−"
            },
            {
                "value": "multiply",
                "label": "×"
            },
            {
                "value": "divide",
                "label": "÷"
            }
        ]
    },
    {
        "id": "b",
        "label": "Second fraction",
        "defaultValue": "3/4"
    }
];

export function FractionCalculatorPage() {
    return <CalculatorTool name="Fraction Calculator" description="Add, subtract, multiply and divide fractions and mixed numbers." fields={FIELDS} compute={fractionCalc} />;
}
