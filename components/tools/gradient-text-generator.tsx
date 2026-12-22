"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { gradientText } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "sample",
        "label": "Preview text",
        "defaultValue": "Gradient",
        "kind": "text"
    },
    {
        "id": "angle",
        "label": "Angle",
        "defaultValue": "90",
        "kind": "number",
        "min": 0,
        "max": 360
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#f97316",
        "kind": "color"
    },
    {
        "id": "p1",
        "label": "Stop 1 (%)",
        "defaultValue": "0",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "c2",
        "label": "Colour 2",
        "defaultValue": "#db2777",
        "kind": "color"
    },
    {
        "id": "p2",
        "label": "Stop 2 (%)",
        "defaultValue": "100",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "c3",
        "label": "Colour 3 (optional)",
        "defaultValue": "",
        "kind": "color"
    },
    {
        "id": "p3",
        "label": "Stop 3 (%)",
        "defaultValue": "50",
        "kind": "number",
        "min": 0,
        "max": 100
    }
];

export function GradientTextGeneratorPage() {
    return <CssPreviewTool name="Gradient Text Generator" description="Fill text with a CSS gradient using background-clip." fields={FIELDS} generate={gradientText} filename="gradient-text-generator.css" />;
}
