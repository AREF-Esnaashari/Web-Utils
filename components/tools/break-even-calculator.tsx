"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateBreakEven } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "fixed",
        "label": "Fixed costs",
        "defaultValue": "10000"
    },
    {
        "id": "price",
        "label": "Price per unit",
        "defaultValue": "50"
    },
    {
        "id": "variable",
        "label": "Variable cost per unit",
        "defaultValue": "30"
    }
];

export function BreakEvenCalculatorPage() {
    return <CalculatorTool name="Break-Even Calculator" description="Find how many units you must sell to cover fixed costs." fields={FIELDS} compute={calculateBreakEven} />;
}
