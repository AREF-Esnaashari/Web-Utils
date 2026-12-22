"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calories } from "@/lib/misc-calc";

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
        "id": "age",
        "label": "Age",
        "defaultValue": "30"
    },
    {
        "id": "height",
        "label": "Height (cm)",
        "defaultValue": "175"
    },
    {
        "id": "weight",
        "label": "Weight (kg)",
        "defaultValue": "70"
    },
    {
        "id": "activity",
        "label": "Activity",
        "defaultValue": "1.55",
        "kind": "select",
        "options": [
            {
                "value": "1.2",
                "label": "Sedentary"
            },
            {
                "value": "1.375",
                "label": "Light (1-3 days/week)"
            },
            {
                "value": "1.55",
                "label": "Moderate (3-5 days/week)"
            },
            {
                "value": "1.725",
                "label": "Very active (6-7 days/week)"
            },
            {
                "value": "1.9",
                "label": "Extra active (physical job)"
            }
        ]
    }
];

export function CalorieCalculatorPage() {
    return <CalculatorTool name="Calorie Calculator" description="Estimate daily calorie needs (BMR and TDEE) for maintenance, loss or gain." fields={FIELDS} compute={calories} />;
}
