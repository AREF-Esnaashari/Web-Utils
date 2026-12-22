"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCagr } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "start",
        "label": "Beginning value",
        "defaultValue": "10000"
    },
    {
        "id": "end",
        "label": "Ending value",
        "defaultValue": "20000"
    },
    {
        "id": "years",
        "label": "Number of years",
        "defaultValue": "5"
    }
];

export function CagrCalculatorPage() {
    return <CalculatorTool name="CAGR Calculator" description="Calculate the compound annual growth rate between a beginning and ending value." fields={FIELDS} compute={calculateCagr} />;
}
