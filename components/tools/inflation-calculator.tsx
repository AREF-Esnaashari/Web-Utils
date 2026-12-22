"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateInflation } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "1000"
    },
    {
        "id": "rate",
        "label": "Annual inflation rate (%)",
        "defaultValue": "3"
    },
    {
        "id": "years",
        "label": "Years",
        "defaultValue": "10"
    }
];

export function InflationCalculatorPage() {
    return <CalculatorTool name="Inflation Calculator" description="See how inflation changes prices and purchasing power over time." fields={FIELDS} compute={calculateInflation} />;
}
