"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSimpleInterest } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "principal",
        label: "Principal",
        defaultValue: "10000"
    },
    {
        id: "rate",
        label: "Annual interest rate (%)",
        defaultValue: "5"
    },
    {
        id: "years",
        label: "Time (years)",
        defaultValue: "3"
    }
];

export function SimpleInterestCalculatorPage() {
    return (
        <CalculatorTool
            name="Simple Interest Calculator"
            description="Calculate simple interest and the total amount from principal, rate and time."
            fields={FIELDS}
            compute={calculateSimpleInterest}
        />
    );
}
