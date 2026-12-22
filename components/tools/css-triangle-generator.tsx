"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssTriangle } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "direction",
        "label": "Direction",
        "defaultValue": "up",
        "kind": "select",
        "options": [
            {
                "value": "up",
                "label": "up"
            },
            {
                "value": "down",
                "label": "down"
            },
            {
                "value": "left",
                "label": "left"
            },
            {
                "value": "right",
                "label": "right"
            }
        ]
    },
    {
        "id": "width",
        "label": "Width",
        "defaultValue": "120",
        "kind": "number",
        "min": 2,
        "max": 400
    },
    {
        "id": "height",
        "label": "Height",
        "defaultValue": "100",
        "kind": "number",
        "min": 2,
        "max": 400
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#f43f5e",
        "kind": "color"
    }
];

export function CssTriangleGeneratorPage() {
    return <CssPreviewTool name="CSS Triangle Generator" description="Make pure-CSS triangles pointing in any direction." fields={FIELDS} generate={cssTriangle} filename="css-triangle-generator.css" />;
}
