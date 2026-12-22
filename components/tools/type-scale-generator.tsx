"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { typeScale } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "base",
        "label": "Base size (px)",
        "defaultValue": "16"
    },
    {
        "id": "ratio",
        "label": "Ratio",
        "defaultValue": "1.25",
        "kind": "select",
        "options": [
            {
                "value": "1.067",
                "label": "1.067 Minor second"
            },
            {
                "value": "1.125",
                "label": "1.125 Major second"
            },
            {
                "value": "1.2",
                "label": "1.2 Minor third"
            },
            {
                "value": "1.25",
                "label": "1.25 Major third"
            },
            {
                "value": "1.333",
                "label": "1.333 Perfect fourth"
            },
            {
                "value": "1.414",
                "label": "1.414 Augmented fourth"
            },
            {
                "value": "1.5",
                "label": "1.5 Perfect fifth"
            },
            {
                "value": "1.618",
                "label": "1.618 Golden ratio"
            }
        ]
    },
    {
        "id": "up",
        "label": "Steps up",
        "defaultValue": "6"
    },
    {
        "id": "down",
        "label": "Steps down",
        "defaultValue": "2"
    }
];

export function TypeScaleGeneratorPage() {
    return <CalculatorTool name="Type Scale Generator" description="Generate a modular type scale from a base size and ratio." fields={FIELDS} compute={typeScale} />;
}
