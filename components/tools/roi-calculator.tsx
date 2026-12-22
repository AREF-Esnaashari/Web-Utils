"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateRoi } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "invested",
        label: "Amount invested",
        defaultValue: "1000"
    },
    {
        id: "returned",
        label: "Amount returned",
        defaultValue: "1500"
    },
    {
        id: "years",
        label: "Investment length (years)",
        defaultValue: "2",
        hint: "Optional. Used for annualized ROI."
    }
];

export function RoiCalculatorPage() {
    return (
        <CalculatorTool
            name="ROI Calculator"
            description="Calculate return on investment, net gain and annualized ROI."
            fields={FIELDS}
            compute={calculateRoi}
        />
    );
}
