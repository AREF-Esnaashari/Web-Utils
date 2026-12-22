"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { neumorphism } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "color",
        "label": "Surface colour",
        "defaultValue": "#e0e5ec",
        "kind": "color"
    },
    {
        "id": "distance",
        "label": "Distance",
        "defaultValue": "12",
        "kind": "number",
        "min": 1,
        "max": 50
    },
    {
        "id": "blur",
        "label": "Blur",
        "defaultValue": "24",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "intensity",
        "label": "Intensity (%)",
        "defaultValue": "15",
        "kind": "number",
        "min": 1,
        "max": 60
    },
    {
        "id": "radius",
        "label": "Corner radius",
        "defaultValue": "40",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "shape",
        "label": "Shape",
        "defaultValue": "flat",
        "kind": "select",
        "options": [
            {
                "value": "flat",
                "label": "flat"
            },
            {
                "value": "concave",
                "label": "concave"
            },
            {
                "value": "convex",
                "label": "convex"
            },
            {
                "value": "pressed",
                "label": "pressed"
            }
        ]
    }
];

export function NeumorphismGeneratorPage() {
    return <CssPreviewTool name="Neumorphism Generator" description="Generate soft-UI neumorphic shadows for flat, concave, convex and pressed shapes." fields={FIELDS} generate={neumorphism} filename="neumorphism-generator.css" />;
}
