"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssGradient } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "type",
        "label": "Type",
        "defaultValue": "linear",
        "kind": "select",
        "options": [
            {
                "value": "linear",
                "label": "linear"
            },
            {
                "value": "radial",
                "label": "radial"
            },
            {
                "value": "conic",
                "label": "conic"
            }
        ]
    },
    {
        "id": "angle",
        "label": "Angle",
        "defaultValue": "135",
        "kind": "number",
        "min": 0,
        "max": 360
    },
    {
        "id": "shape",
        "label": "Radial shape",
        "defaultValue": "circle",
        "kind": "select",
        "options": [
            {
                "value": "circle",
                "label": "circle"
            },
            {
                "value": "ellipse",
                "label": "ellipse"
            }
        ]
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#6366f1",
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
        "defaultValue": "#ec4899",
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
    },
    {
        "id": "c4",
        "label": "Colour 4 (optional)",
        "defaultValue": "",
        "kind": "color"
    },
    {
        "id": "p4",
        "label": "Stop 4 (%)",
        "defaultValue": "75",
        "kind": "number",
        "min": 0,
        "max": 100
    }
];

export function CssGradientGeneratorPage() {
    return <CssPreviewTool name="CSS Gradient Generator" description="Build linear, radial and conic CSS gradients with up to four colours." fields={FIELDS} generate={cssGradient} filename="css-gradient-generator.css" />;
}
