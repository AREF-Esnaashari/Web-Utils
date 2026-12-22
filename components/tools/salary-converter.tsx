"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSalary } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "amount",
        label: "Pay amount",
        defaultValue: "60000"
    },
    {
        id: "period",
        label: "Pay period",
        defaultValue: "annual",
        kind: "select",
        options: [
            {
                value: "hourly",
                label: "Hourly"
            },
            {
                value: "daily",
                label: "Daily"
            },
            {
                value: "weekly",
                label: "Weekly"
            },
            {
                value: "biweekly",
                label: "Bi-weekly"
            },
            {
                value: "monthly",
                label: "Monthly"
            },
            {
                value: "annual",
                label: "Annual"
            }
        ]
    },
    {
        id: "hours",
        label: "Hours per week",
        defaultValue: "40"
    },
    {
        id: "days",
        label: "Days per week",
        defaultValue: "5"
    },
    {
        id: "weeks",
        label: "Weeks per year",
        defaultValue: "52",
        hint: "Use fewer weeks to account for unpaid leave."
    }
];

export function SalaryConverterPage() {
    return (
        <CalculatorTool
            name="Salary Converter"
            description="Convert pay between hourly, daily, weekly, bi-weekly, monthly and annual amounts."
            fields={FIELDS}
            compute={calculateSalary}
        />
    );
}
