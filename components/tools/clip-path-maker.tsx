"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { clipPath } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "shape",
        "label": "Shape",
        "defaultValue": "hexagon",
        "kind": "select",
        "options": [
            {
                "value": "triangle",
                "label": "triangle"
            },
            {
                "value": "rhombus",
                "label": "rhombus"
            },
            {
                "value": "pentagon",
                "label": "pentagon"
            },
            {
                "value": "hexagon",
                "label": "hexagon"
            },
            {
                "value": "octagon",
                "label": "octagon"
            },
            {
                "value": "star",
                "label": "star"
            },
            {
                "value": "arrow",
                "label": "arrow"
            },
            {
                "value": "chevron",
                "label": "chevron"
            },
            {
                "value": "message",
                "label": "message"
            },
            {
                "value": "circle",
                "label": "circle"
            },
            {
                "value": "ellipse",
                "label": "ellipse"
            },
            {
                "value": "inset",
                "label": "inset"
            }
        ]
    },
    {
        "id": "custom",
        "label": "Custom polygon (optional)",
        "defaultValue": "",
        "kind": "textarea",
        "hint": "x y pairs separated by commas, e.g. 0% 0%, 100% 0%, 50% 100%"
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#22d3ee",
        "kind": "color"
    },
    {
        "id": "c2",
        "label": "Colour 2",
        "defaultValue": "#6366f1",
        "kind": "color"
    }
];

export function ClipPathMakerPage() {
    return <CssPreviewTool name="Clip Path Maker" description="Clip elements into triangles, stars, hexagons and custom polygons." fields={FIELDS} generate={clipPath} filename="clip-path-maker.css" />;
}
