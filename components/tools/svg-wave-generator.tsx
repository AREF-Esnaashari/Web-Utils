"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { svgWave } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "height",
        "label": "Height",
        "defaultValue": "240",
        "kind": "number",
        "min": 40,
        "max": 600
    },
    {
        "id": "waves",
        "label": "Waves",
        "defaultValue": "4",
        "kind": "number",
        "min": 1,
        "max": 20
    },
    {
        "id": "amplitude",
        "label": "Amplitude (%)",
        "defaultValue": "40",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "layers",
        "label": "Layers",
        "defaultValue": "2",
        "kind": "number",
        "min": 1,
        "max": 4
    },
    {
        "id": "seed",
        "label": "Seed",
        "defaultValue": "3",
        "kind": "number",
        "min": 1,
        "max": 9999
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "position",
        "label": "Position",
        "defaultValue": "bottom",
        "kind": "select",
        "options": [
            {
                "value": "bottom",
                "label": "bottom"
            },
            {
                "value": "top",
                "label": "top"
            }
        ]
    }
];

export function SvgWaveGeneratorPage() {
    return <CssPreviewTool name="SVG Wave Generator" description="Generate layered SVG wave dividers for page sections." fields={FIELDS} generate={svgWave} filename="svg-wave-generator.css" />;
}
