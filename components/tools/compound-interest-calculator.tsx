"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCompoundInterest } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "principal",
        "label": "Initial deposit",
        "defaultValue": "10000"
    },
    {
        "id": "rate",
        "label": "Annual interest rate (%)",
        "defaultValue": "6"
    },
    {
        "id": "years",
        "label": "Years",
        "defaultValue": "10"
    },
    {
        "id": "frequency",
        "label": "Compounding",
        "defaultValue": "12",
        "kind": "select",
        "options": [
            {
                "value": "1",
                "label": "Yearly"
            },
            {
                "value": "4",
                "label": "Quarterly"
            },
            {
                "value": "12",
                "label": "Monthly"
            },
            {
                "value": "365",
                "label": "Daily"
            }
        ]
    },
    {
        "id": "monthly",
        "label": "Monthly contribution",
        "defaultValue": "100"
    }
];

export function CompoundInterestCalculatorPage() {
    return <CalculatorTool name="Compound Interest Calculator" description="Project the future value of savings with compound interest and monthly contributions." fields={FIELDS} compute={calculateCompoundInterest} />;
}
