"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { backgroundGenerator } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "style",
        "label": "Style",
        "defaultValue": "aurora",
        "kind": "select",
        "options": [
            {
                "value": "aurora",
                "label": "aurora"
            },
            {
                "value": "sunset",
                "label": "sunset"
            },
            {
                "value": "spotlight",
                "label": "spotlight"
            },
            {
                "value": "duotone",
                "label": "duotone"
            },
            {
                "value": "waves",
                "label": "waves"
            }
        ]
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#0f172a",
        "kind": "color"
    },
    {
        "id": "c2",
        "label": "Colour 2",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "c3",
        "label": "Colour 3",
        "defaultValue": "#ec4899",
        "kind": "color"
    }
];

export function BackgroundGeneratorPage() {
    return <CssPreviewTool name="Background Generator" description="Generate aurora, sunset, spotlight and wave CSS backgrounds." fields={FIELDS} generate={backgroundGenerator} filename="background-generator.css" />;
}
