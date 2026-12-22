"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { mixColors } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "color1",
        "label": "Colour 1",
        "defaultValue": "#ff0000"
    },
    {
        "id": "color2",
        "label": "Colour 2",
        "defaultValue": "#0000ff"
    },
    {
        "id": "weight",
        "label": "Amount of colour 2 (%)",
        "defaultValue": "50"
    },
    {
        "id": "space",
        "label": "Mix in",
        "defaultValue": "srgb",
        "kind": "select",
        "options": [
            {
                "value": "srgb",
                "label": "sRGB (like CSS color-mix default)"
            },
            {
                "value": "linear",
                "label": "Linear light (more natural)"
            }
        ]
    }
];

export function ColorMixerPage() {
    return <CalculatorTool name="Color Mixer" description="Mix two colours in any proportion." fields={FIELDS} compute={mixColors} />;
}
