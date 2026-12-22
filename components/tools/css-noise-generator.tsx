"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssNoise } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "background",
        "label": "Base colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "frequency",
        "label": "Grain size",
        "defaultValue": "65",
        "kind": "number",
        "min": 1,
        "max": 100
    },
    {
        "id": "octaves",
        "label": "Detail",
        "defaultValue": "3",
        "kind": "number",
        "min": 1,
        "max": 6
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "35",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "type",
        "label": "Noise type",
        "defaultValue": "fractalNoise",
        "kind": "select",
        "options": [
            {
                "value": "fractalNoise",
                "label": "Fractal"
            },
            {
                "value": "turbulence",
                "label": "Turbulence"
            }
        ]
    }
];

export function CssNoiseGeneratorPage() {
    return <CssPreviewTool name="CSS Noise Generator" description="Add a film-grain noise texture to any background with CSS." fields={FIELDS} generate={cssNoise} filename="css-noise-generator.css" />;
}
