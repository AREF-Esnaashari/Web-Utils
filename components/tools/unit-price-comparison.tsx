"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitPrice } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "aPrice",
        "label": "Item A price",
        "defaultValue": "4.99"
    },
    {
        "id": "aQty",
        "label": "Item A quantity",
        "defaultValue": "500"
    },
    {
        "id": "bPrice",
        "label": "Item B price",
        "defaultValue": "8.49"
    },
    {
        "id": "bQty",
        "label": "Item B quantity",
        "defaultValue": "1000"
    },
    {
        "id": "cPrice",
        "label": "Item C price (optional)",
        "defaultValue": ""
    },
    {
        "id": "cQty",
        "label": "Item C quantity (optional)",
        "defaultValue": ""
    }
];

export function UnitPriceComparisonPage() {
    return <CalculatorTool name="Unit Price Comparison" description="Compare price per unit to find the best value." fields={FIELDS} compute={unitPrice} />;
}
