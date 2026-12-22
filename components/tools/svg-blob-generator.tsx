"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { svgBlob } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "seed",
        "label": "Seed",
        "defaultValue": "42",
        "kind": "number",
        "min": 1,
        "max": 99999
    },
    {
        "id": "points",
        "label": "Points",
        "defaultValue": "6",
        "kind": "number",
        "min": 3,
        "max": 20
    },
    {
        "id": "randomness",
        "label": "Randomness (%)",
        "defaultValue": "60",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#8b5cf6",
        "kind": "color"
    },
    {
        "id": "gradient",
        "label": "Gradient fill",
        "defaultValue": "true",
        "kind": "checkbox"
    },
    {
        "id": "c2",
        "label": "Colour 2",
        "defaultValue": "#ec4899",
        "kind": "color"
    }
];

export function SvgBlobGeneratorPage() {
    return <CssPreviewTool name="SVG Blob Generator" description="Generate random organic SVG blob shapes." fields={FIELDS} generate={svgBlob} filename="svg-blob-generator.css" />;
}
