"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCpm } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "cost",
        "label": "Campaign cost",
        "defaultValue": "500"
    },
    {
        "id": "impressions",
        "label": "Impressions",
        "defaultValue": "100000"
    }
];

export function CpmCalculatorPage() {
    return <CalculatorTool name="CPM Calculator" description="Calculate the cost per thousand impressions of an ad campaign." fields={FIELDS} compute={calculateCpm} />;
}
