"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssButton } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "label",
        "label": "Label",
        "defaultValue": "Get started",
        "kind": "text"
    },
    {
        "id": "style",
        "label": "Style",
        "defaultValue": "solid",
        "kind": "select",
        "options": [
            {
                "value": "solid",
                "label": "solid"
            },
            {
                "value": "outline",
                "label": "outline"
            },
            {
                "value": "gradient",
                "label": "gradient"
            },
            {
                "value": "soft",
                "label": "soft"
            }
        ]
    },
    {
        "id": "background",
        "label": "Button colour",
        "defaultValue": "#4f46e5",
        "kind": "color"
    },
    {
        "id": "color",
        "label": "Text colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "radius",
        "label": "Corner radius",
        "defaultValue": "10",
        "kind": "number",
        "min": 0,
        "max": 50
    },
    {
        "id": "paddingY",
        "label": "Vertical padding",
        "defaultValue": "12",
        "kind": "number",
        "min": 2,
        "max": 40
    },
    {
        "id": "paddingX",
        "label": "Horizontal padding",
        "defaultValue": "24",
        "kind": "number",
        "min": 4,
        "max": 80
    },
    {
        "id": "fontSize",
        "label": "Font size",
        "defaultValue": "16",
        "kind": "number",
        "min": 10,
        "max": 32
    }
];

export function CssButtonGeneratorPage() {
    return <CssPreviewTool name="CSS Button Generator" description="Design CSS buttons with hover and focus styles." fields={FIELDS} generate={cssButton} filename="css-button-generator.css" />;
}
