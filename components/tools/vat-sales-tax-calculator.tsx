"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateVat } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "mode",
        label: "Calculation",
        defaultValue: "add",
        kind: "select",
        options: [
            {
                value: "add",
                label: "Add tax to a net amount"
            },
            {
                value: "remove",
                label: "Remove tax from a gross amount"
            }
        ]
    },
    {
        id: "amount",
        label: "Amount",
        defaultValue: "100"
    },
    {
        id: "rate",
        label: "Tax rate (%)",
        defaultValue: "20"
    }
];

export function VatSalesTaxCalculatorPage() {
    return (
        <CalculatorTool
            name="VAT and Sales Tax Calculator"
            description="Add VAT or sales tax to a net price, or remove it from a gross price."
            fields={FIELDS}
            compute={calculateVat}
        />
    );
}
