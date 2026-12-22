"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateEmi } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "principal",
        label: "Loan amount",
        defaultValue: "500000"
    },
    {
        id: "rate",
        label: "Annual interest rate (%)",
        defaultValue: "9"
    },
    {
        id: "months",
        label: "Tenure (months)",
        defaultValue: "60"
    }
];

export function EmiCalculatorPage() {
    return (
        <CalculatorTool
            name="EMI Calculator"
            description="Calculate the monthly EMI, total interest and total payment for a loan."
            fields={FIELDS}
            compute={calculateEmi}
        />
    );
}
