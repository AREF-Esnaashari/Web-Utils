"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateNetWorth } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "assets",
        label: "Assets",
        defaultValue: "Savings: 15000\nRetirement: 40000\nHome: 300000",
        kind: "textarea",
        hint: "One per line, as \"Name: amount\" or just the amount."
    },
    {
        id: "liabilities",
        label: "Liabilities",
        defaultValue: "Mortgage: 220000\nCar loan: 8000",
        kind: "textarea",
        hint: "One per line, as \"Name: amount\" or just the amount."
    }
];

export function NetWorthCalculatorPage() {
    return (
        <CalculatorTool
            name="Net Worth Calculator"
            description="Add up assets and liabilities to calculate your net worth."
            fields={FIELDS}
            compute={calculateNetWorth}
        />
    );
}
