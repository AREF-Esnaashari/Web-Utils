"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateEoq } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "demand",
        "label": "Annual demand (units)",
        "defaultValue": "12000"
    },
    {
        "id": "orderCost",
        "label": "Cost per order",
        "defaultValue": "50"
    },
    {
        "id": "holding",
        "label": "Holding cost per unit per year",
        "defaultValue": "2"
    }
];

export function EoqCalculatorPage() {
    return <CalculatorTool name="EOQ Calculator" description="Calculate the economic order quantity that minimises ordering and holding costs." fields={FIELDS} compute={calculateEoq} />;
}
