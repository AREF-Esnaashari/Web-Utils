"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSavingsGoal } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "goal",
        label: "Savings goal",
        defaultValue: "20000"
    },
    {
        id: "current",
        label: "Current savings",
        defaultValue: "2000"
    },
    {
        id: "rate",
        label: "Annual return (%)",
        defaultValue: "4"
    },
    {
        id: "months",
        label: "Months to goal",
        defaultValue: "36"
    }
];

export function SavingsGoalCalculatorPage() {
    return (
        <CalculatorTool
            name="Savings Goal Calculator"
            description="Find the monthly deposit needed to reach a savings goal by a target date."
            fields={FIELDS}
            compute={calculateSavingsGoal}
        />
    );
}
