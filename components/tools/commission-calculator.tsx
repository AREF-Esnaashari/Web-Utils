"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCommission } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "sales",
        "label": "Sales amount",
        "defaultValue": "50000"
    },
    {
        "id": "rate",
        "label": "Commission rate (%)",
        "defaultValue": "5"
    },
    {
        "id": "base",
        "label": "Base pay — optional",
        "defaultValue": "0"
    }
];

export function CommissionCalculatorPage() {
    return <CalculatorTool name="Commission Calculator" description="Calculate sales commission and total pay with an optional base salary." fields={FIELDS} compute={calculateCommission} />;
}
