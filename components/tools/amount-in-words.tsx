"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { amountInWords } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "1250.75"
    },
    {
        "id": "currency",
        "label": "Currency",
        "defaultValue": "USD",
        "kind": "select",
        "options": [
            {
                "value": "USD",
                "label": "US dollars"
            },
            {
                "value": "EUR",
                "label": "Euros"
            },
            {
                "value": "GBP",
                "label": "Pounds"
            },
            {
                "value": "INR",
                "label": "Rupees"
            },
            {
                "value": "JPY",
                "label": "Yen"
            },
            {
                "value": "CAD",
                "label": "Canadian dollars"
            },
            {
                "value": "AUD",
                "label": "Australian dollars"
            },
            {
                "value": "CHF",
                "label": "Swiss francs"
            },
            {
                "value": "CNY",
                "label": "Yuan"
            },
            {
                "value": "AED",
                "label": "Dirhams"
            },
            {
                "value": "SGD",
                "label": "Singapore dollars"
            },
            {
                "value": "ZAR",
                "label": "Rand"
            }
        ]
    },
    {
        "id": "system",
        "label": "Number system",
        "defaultValue": "international",
        "kind": "select",
        "options": [
            {
                "value": "international",
                "label": "International (million)"
            },
            {
                "value": "indian",
                "label": "Indian (lakh, crore)"
            }
        ]
    }
];

export function AmountInWordsPage() {
    return <CalculatorTool name="Amount In Words" description="Write a money amount in words for cheques and invoices." fields={FIELDS} compute={amountInWords} />;
}
