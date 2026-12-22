"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateRevenue } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "price",
        label: "Price per unit",
        defaultValue: "25"
    },
    {
        id: "units",
        label: "Units sold",
        defaultValue: "1200"
    },
    {
        id: "discount",
        label: "Average discount (%)",
        defaultValue: "5",
        hint: "Optional."
    },
    {
        id: "cost",
        label: "Cost per unit",
        defaultValue: "12",
        hint: "Optional."
    }
];

export function RevenueCalculatorPage() {
    return (
        <CalculatorTool
            name="Revenue Calculator"
            description="Calculate gross and net revenue, gross profit and margin from price and units sold."
            fields={FIELDS}
            compute={calculateRevenue}
        />
    );
}
