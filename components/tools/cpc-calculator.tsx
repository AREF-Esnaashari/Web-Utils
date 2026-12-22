"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCpc } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "cost",
        "label": "Campaign cost",
        "defaultValue": "500"
    },
    {
        "id": "clicks",
        "label": "Clicks",
        "defaultValue": "400"
    }
];

export function CpcCalculatorPage() {
    return <CalculatorTool name="CPC Calculator" description="Calculate the cost per click of an ad campaign." fields={FIELDS} compute={calculateCpc} />;
}
