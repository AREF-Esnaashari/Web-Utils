"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { darkModePalette } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "brand",
        "label": "Brand colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "tone",
        "label": "Neutral tone",
        "defaultValue": "neutral",
        "kind": "select",
        "options": [
            {
                "value": "neutral",
                "label": "neutral"
            },
            {
                "value": "warm",
                "label": "warm"
            },
            {
                "value": "cool",
                "label": "cool"
            }
        ]
    }
];

export function DarkModePaletteGeneratorPage() {
    return <CssPreviewTool name="Dark Mode Palette Generator" description="Generate light and dark theme CSS variables from a brand colour." fields={FIELDS} generate={darkModePalette} filename="dark-mode-palette-generator.css" />;
}
