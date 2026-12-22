"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { textShadow } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "sample",
        "label": "Preview text",
        "defaultValue": "Shadow",
        "kind": "text"
    },
    {
        "id": "x",
        "label": "Horizontal offset",
        "defaultValue": "3",
        "kind": "number",
        "min": -50,
        "max": 50
    },
    {
        "id": "y",
        "label": "Vertical offset",
        "defaultValue": "3",
        "kind": "number",
        "min": -50,
        "max": 50
    },
    {
        "id": "blur",
        "label": "Blur",
        "defaultValue": "6",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "color",
        "label": "Shadow colour",
        "defaultValue": "#000000",
        "kind": "color"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "40",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "text",
        "label": "Text colour",
        "defaultValue": "#1e293b",
        "kind": "color"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#f8fafc",
        "kind": "color"
    }
];

export function TextShadowGeneratorPage() {
    return <CssPreviewTool name="Text Shadow Generator" description="Create CSS text shadows with a live preview." fields={FIELDS} generate={textShadow} filename="text-shadow-generator.css" />;
}
