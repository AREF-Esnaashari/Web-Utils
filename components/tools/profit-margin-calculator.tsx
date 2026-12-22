"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateProfitMargin } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "cost",
        label: "Cost",
        defaultValue: "60"
    },
    {
        id: "revenue",
        label: "Revenue (selling price)",
        defaultValue: "100"
    }
];

export function ProfitMarginCalculatorPage() {
    return (
        <CalculatorTool
            name="Profit Margin Calculator"
            description="Calculate profit, profit margin and markup from cost and revenue."
            fields={FIELDS}
            compute={calculateProfitMargin}
        />
    );
}
