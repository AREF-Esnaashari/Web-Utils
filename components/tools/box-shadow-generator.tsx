"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { boxShadow } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "x",
        "label": "Horizontal offset",
        "defaultValue": "0",
        "kind": "number",
        "min": -100,
        "max": 100
    },
    {
        "id": "y",
        "label": "Vertical offset",
        "defaultValue": "10",
        "kind": "number",
        "min": -100,
        "max": 100
    },
    {
        "id": "blur",
        "label": "Blur",
        "defaultValue": "30",
        "kind": "number",
        "min": 0,
        "max": 200
    },
    {
        "id": "spread",
        "label": "Spread",
        "defaultValue": "-5",
        "kind": "number",
        "min": -100,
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
        "defaultValue": "25",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "inset",
        "label": "Inset shadow",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "box",
        "label": "Box colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#f1f5f9",
        "kind": "color"
    }
];

export function BoxShadowGeneratorPage() {
    return <CssPreviewTool name="Box Shadow Generator" description="Design CSS box shadows with a live preview." fields={FIELDS} generate={boxShadow} filename="box-shadow-generator.css" />;
}
