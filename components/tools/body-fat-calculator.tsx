"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { bodyFat } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "sex",
        "label": "Sex",
        "defaultValue": "male",
        "kind": "select",
        "options": [
            {
                "value": "male",
                "label": "Male"
            },
            {
                "value": "female",
                "label": "Female"
            }
        ]
    },
    {
        "id": "height",
        "label": "Height (cm)",
        "defaultValue": "178"
    },
    {
        "id": "neck",
        "label": "Neck (cm)",
        "defaultValue": "38"
    },
    {
        "id": "waist",
        "label": "Waist (cm)",
        "defaultValue": "85"
    },
    {
        "id": "hip",
        "label": "Hip (cm)",
        "defaultValue": "95",
        "showWhen": {
            "field": "sex",
            "values": [
                "female"
            ]
        }
    },
    {
        "id": "weight",
        "label": "Weight (kg, optional)",
        "defaultValue": ""
    }
];

export function BodyFatCalculatorPage() {
    return <CalculatorTool name="Body Fat Calculator" description="Estimate body fat percentage with the U.S. Navy tape method." fields={FIELDS} compute={bodyFat} />;
}
