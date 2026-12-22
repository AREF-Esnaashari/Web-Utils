"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { currencyFormat } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "1234567.891"
    },
    {
        "id": "currency",
        "label": "Currency",
        "defaultValue": "USD",
        "kind": "select",
        "options": [
            {
                "value": "USD",
                "label": "USD"
            },
            {
                "value": "EUR",
                "label": "EUR"
            },
            {
                "value": "GBP",
                "label": "GBP"
            },
            {
                "value": "INR",
                "label": "INR"
            },
            {
                "value": "JPY",
                "label": "JPY"
            },
            {
                "value": "CAD",
                "label": "CAD"
            },
            {
                "value": "AUD",
                "label": "AUD"
            },
            {
                "value": "CHF",
                "label": "CHF"
            },
            {
                "value": "CNY",
                "label": "CNY"
            },
            {
                "value": "AED",
                "label": "AED"
            },
            {
                "value": "SGD",
                "label": "SGD"
            },
            {
                "value": "ZAR",
                "label": "ZAR"
            },
            {
                "value": "BRL",
                "label": "BRL"
            },
            {
                "value": "MXN",
                "label": "MXN"
            },
            {
                "value": "KRW",
                "label": "KRW"
            },
            {
                "value": "SEK",
                "label": "SEK"
            },
            {
                "value": "NOK",
                "label": "NOK"
            },
            {
                "value": "NZD",
                "label": "NZD"
            }
        ]
    }
];

export function CurrencyFormatterPage() {
    return <CalculatorTool name="Currency Formatter" description="Format an amount in any currency across locales." fields={FIELDS} compute={currencyFormat} />;
}
