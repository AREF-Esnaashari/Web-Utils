"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCtr } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "clicks",
        "label": "Clicks",
        "defaultValue": "250"
    },
    {
        "id": "impressions",
        "label": "Impressions",
        "defaultValue": "10000"
    }
];

export function CtrCalculatorPage() {
    return <CalculatorTool name="CTR Calculator" description="Calculate click-through rate from clicks and impressions." fields={FIELDS} compute={calculateCtr} />;
}
