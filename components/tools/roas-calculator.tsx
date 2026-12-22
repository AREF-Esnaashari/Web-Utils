"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateRoas } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "spend",
        label: "Ad spend",
        defaultValue: "2000"
    },
    {
        id: "revenue",
        label: "Revenue from ads",
        defaultValue: "8000"
    },
    {
        id: "margin",
        label: "Profit margin (%)",
        defaultValue: "40",
        hint: "Optional. Used for break-even ROAS and profit."
    }
];

export function RoasCalculatorPage() {
    return (
        <CalculatorTool
            name="ROAS Calculator"
            description="Calculate return on ad spend and the break-even ROAS for your margin."
            fields={FIELDS}
            compute={calculateRoas}
        />
    );
}
