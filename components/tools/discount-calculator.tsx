"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateDiscount } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "price",
        "label": "Original price",
        "defaultValue": "120"
    },
    {
        "id": "discount",
        "label": "Discount (%)",
        "defaultValue": "25"
    },
    {
        "id": "tax",
        "label": "Sales tax (%) — optional",
        "defaultValue": "0"
    }
];

export function DiscountCalculatorPage() {
    return <CalculatorTool name="Discount Calculator" description="Work out the sale price, how much you save and the final price after tax." fields={FIELDS} compute={calculateDiscount} />;
}
