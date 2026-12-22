"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateFreelanceRate } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "income",
        "label": "Target take-home income per year",
        "defaultValue": "60000"
    },
    {
        "id": "expenses",
        "label": "Yearly business expenses",
        "defaultValue": "5000"
    },
    {
        "id": "tax",
        "label": "Tax rate (%)",
        "defaultValue": "25"
    },
    {
        "id": "hours",
        "label": "Billable hours per week",
        "defaultValue": "25"
    },
    {
        "id": "weeks",
        "label": "Working weeks per year",
        "defaultValue": "46"
    }
];

export function FreelanceRateCalculatorPage() {
    return <CalculatorTool name="Freelance Rate Calculator" description="Work out the hourly and day rate you need to reach a target income." fields={FIELDS} compute={calculateFreelanceRate} />;
}
