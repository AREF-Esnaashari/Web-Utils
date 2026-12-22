"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSip } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "monthly",
        label: "Monthly investment",
        defaultValue: "5000"
    },
    {
        id: "rate",
        label: "Expected annual return (%)",
        defaultValue: "12"
    },
    {
        id: "years",
        label: "Time period (years)",
        defaultValue: "10"
    }
];

export function SipCalculatorPage() {
    return (
        <CalculatorTool
            name="SIP Calculator"
            description="Estimate the future value of a monthly systematic investment plan."
            fields={FIELDS}
            compute={calculateSip}
        />
    );
}
