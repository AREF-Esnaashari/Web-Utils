"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateLoan } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "amount",
        "label": "Loan amount",
        "defaultValue": "25000"
    },
    {
        "id": "rate",
        "label": "Annual interest rate (%)",
        "defaultValue": "7"
    },
    {
        "id": "years",
        "label": "Loan term (years)",
        "defaultValue": "5"
    }
];

export function LoanCalculatorPage() {
    return <CalculatorTool name="Loan Calculator" description="Calculate the monthly payment, total paid and total interest of a loan." fields={FIELDS} compute={calculateLoan} />;
}
