"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateMortgage } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "price",
        label: "Home price",
        defaultValue: "400000"
    },
    {
        id: "down",
        label: "Down payment",
        defaultValue: "80000"
    },
    {
        id: "rate",
        label: "Interest rate (%)",
        defaultValue: "6.5"
    },
    {
        id: "years",
        label: "Loan term (years)",
        defaultValue: "30"
    },
    {
        id: "tax",
        label: "Annual property tax",
        defaultValue: "4800"
    },
    {
        id: "insurance",
        label: "Annual home insurance",
        defaultValue: "1500"
    }
];

export function MortgageCalculatorPage() {
    return (
        <CalculatorTool
            name="Mortgage Calculator"
            description="Estimate monthly mortgage payments, including property tax and insurance."
            fields={FIELDS}
            compute={calculateMortgage}
        />
    );
}
