"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { backgroundPattern } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "pattern",
        "label": "Pattern",
        "defaultValue": "dots",
        "kind": "select",
        "options": [
            {
                "value": "dots",
                "label": "dots"
            },
            {
                "value": "grid",
                "label": "grid"
            },
            {
                "value": "stripes",
                "label": "stripes"
            },
            {
                "value": "checkerboard",
                "label": "checkerboard"
            },
            {
                "value": "zigzag",
                "label": "zigzag"
            },
            {
                "value": "diagonal",
                "label": "diagonal"
            },
            {
                "value": "cross",
                "label": "cross"
            }
        ]
    },
    {
        "id": "size",
        "label": "Size",
        "defaultValue": "24",
        "kind": "number",
        "min": 4,
        "max": 200
    },
    {
        "id": "color",
        "label": "Pattern colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#eef2ff",
        "kind": "color"
    }
];

export function CssPatternGeneratorPage() {
    return <CssPreviewTool name="CSS Pattern Generator" description="Generate dot, grid, stripe, checkerboard and zigzag CSS background patterns." fields={FIELDS} generate={backgroundPattern} filename="css-pattern-generator.css" />;
}
