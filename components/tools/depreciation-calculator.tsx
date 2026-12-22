"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateDepreciation } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "cost",
        "label": "Asset cost",
        "defaultValue": "10000"
    },
    {
        "id": "salvage",
        "label": "Salvage value",
        "defaultValue": "1000"
    },
    {
        "id": "life",
        "label": "Useful life (years)",
        "defaultValue": "5"
    },
    {
        "id": "method",
        "label": "Method",
        "defaultValue": "straight",
        "kind": "select",
        "options": [
            {
                "value": "straight",
                "label": "Straight line"
            },
            {
                "value": "declining",
                "label": "Double-declining balance"
            }
        ]
    }
];

export function DepreciationCalculatorPage() {
    return <CalculatorTool name="Depreciation Calculator" description="Build a straight-line or double-declining balance depreciation schedule." fields={FIELDS} compute={calculateDepreciation} />;
}
