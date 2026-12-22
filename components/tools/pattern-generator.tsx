"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { svgPattern } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "shape",
        "label": "Shape",
        "defaultValue": "circles",
        "kind": "select",
        "options": [
            {
                "value": "circles",
                "label": "circles"
            },
            {
                "value": "squares",
                "label": "squares"
            },
            {
                "value": "plus",
                "label": "plus"
            },
            {
                "value": "lines",
                "label": "lines"
            },
            {
                "value": "waves",
                "label": "waves"
            },
            {
                "value": "triangles",
                "label": "triangles"
            }
        ]
    },
    {
        "id": "size",
        "label": "Tile size",
        "defaultValue": "32",
        "kind": "number",
        "min": 8,
        "max": 200
    },
    {
        "id": "stroke",
        "label": "Line width",
        "defaultValue": "2",
        "kind": "number",
        "min": 1,
        "max": 20
    },
    {
        "id": "color",
        "label": "Shape colour",
        "defaultValue": "#0ea5e9",
        "kind": "color"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#f0f9ff",
        "kind": "color"
    }
];

export function PatternGeneratorPage() {
    return <CssPreviewTool name="Pattern Generator" description="Create seamless SVG patterns of circles, squares, lines and waves." fields={FIELDS} generate={svgPattern} filename="pattern-generator.css" />;
}
