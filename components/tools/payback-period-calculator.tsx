"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculatePaybackPeriod } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "investment",
        label: "Initial investment",
        defaultValue: "50000"
    },
    {
        id: "inflow",
        label: "Annual cash inflow",
        defaultValue: "12000"
    },
    {
        id: "rate",
        label: "Discount rate (%)",
        defaultValue: "8",
        hint: "Optional. Used for discounted payback."
    }
];

export function PaybackPeriodCalculatorPage() {
    return (
        <CalculatorTool
            name="Payback Period Calculator"
            description="Find how long an investment takes to pay back, with an optional discounted payback."
            fields={FIELDS}
            compute={calculatePaybackPeriod}
        />
    );
}
