"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateConversionRate } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "visitors",
        "label": "Visitors",
        "defaultValue": "5000"
    },
    {
        "id": "conversions",
        "label": "Conversions",
        "defaultValue": "150"
    },
    {
        "id": "revenue",
        "label": "Revenue — optional",
        "defaultValue": "0"
    }
];

export function ConversionRateCalculatorPage() {
    return <CalculatorTool name="Conversion Rate Calculator" description="Calculate the conversion rate, and revenue per visitor and per conversion." fields={FIELDS} compute={calculateConversionRate} />;
}
