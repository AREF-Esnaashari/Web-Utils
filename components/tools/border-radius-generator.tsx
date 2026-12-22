"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { borderRadius } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "unit",
        "label": "Unit",
        "defaultValue": "px",
        "kind": "select",
        "options": [
            {
                "value": "px",
                "label": "px"
            },
            {
                "value": "%",
                "label": "%"
            }
        ]
    },
    {
        "id": "tl",
        "label": "Top left",
        "defaultValue": "24",
        "kind": "number",
        "min": 0,
        "max": 200
    },
    {
        "id": "tr",
        "label": "Top right",
        "defaultValue": "24",
        "kind": "number",
        "min": 0,
        "max": 200
    },
    {
        "id": "br",
        "label": "Bottom right",
        "defaultValue": "24",
        "kind": "number",
        "min": 0,
        "max": 200
    },
    {
        "id": "bl",
        "label": "Bottom left",
        "defaultValue": "24",
        "kind": "number",
        "min": 0,
        "max": 200
    },
    {
        "id": "color",
        "label": "Box colour",
        "defaultValue": "#3b82f6",
        "kind": "color"
    }
];

export function BorderRadiusGeneratorPage() {
    return <CssPreviewTool name="Border Radius Generator" description="Set each corner's radius and copy the CSS border-radius." fields={FIELDS} generate={borderRadius} filename="border-radius-generator.css" />;
}
