"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { shoeSize } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "size",
        "label": "Size",
        "defaultValue": "9"
    },
    {
        "id": "system",
        "label": "System",
        "defaultValue": "us-men",
        "kind": "select",
        "options": [
            {
                "value": "us-men",
                "label": "US men's"
            },
            {
                "value": "us-women",
                "label": "US women's"
            },
            {
                "value": "uk",
                "label": "UK"
            },
            {
                "value": "eu",
                "label": "EU"
            },
            {
                "value": "cm",
                "label": "Foot length (cm)"
            }
        ]
    }
];

export function ShoeSizeConverterPage() {
    return <CalculatorTool name="Shoe Size Converter" description="Convert shoe sizes between US, UK, EU and centimetres." fields={FIELDS} compute={shoeSize} />;
}
