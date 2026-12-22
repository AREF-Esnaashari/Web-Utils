"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateTip } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "bill",
        label: "Bill amount",
        defaultValue: "80"
    },
    {
        id: "tip",
        label: "Tip (%)",
        defaultValue: "15"
    },
    {
        id: "people",
        label: "Number of people",
        defaultValue: "2"
    }
];

export function TipCalculatorPage() {
    return (
        <CalculatorTool
            name="Tip Calculator"
            description="Work out the tip, the total and each person's share of a bill."
            fields={FIELDS}
            compute={calculateTip}
        />
    );
}
