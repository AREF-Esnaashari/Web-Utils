"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculatePercentageChange } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "from",
        label: "Original value",
        defaultValue: "80"
    },
    {
        id: "to",
        label: "New value",
        defaultValue: "100"
    }
];

export function PercentageChangeCalculatorPage() {
    return <CalculatorTool name="Percentage Change Calculator" description="Find the percentage increase or decrease between two values, plus the percentage difference." fields={FIELDS} compute={calculatePercentageChange} />;
}
