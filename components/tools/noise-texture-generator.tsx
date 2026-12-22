"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { noiseTexture } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "size",
        "label": "Tile size (px)",
        "defaultValue": "256",
        "kind": "number",
        "min": 32,
        "max": 1024
    },
    {
        "id": "frequency",
        "label": "Grain size",
        "defaultValue": "70",
        "kind": "number",
        "min": 1,
        "max": 100
    },
    {
        "id": "octaves",
        "label": "Detail",
        "defaultValue": "4",
        "kind": "number",
        "min": 1,
        "max": 6
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "50",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "seed",
        "label": "Seed",
        "defaultValue": "1",
        "kind": "number",
        "min": 0,
        "max": 9999
    },
    {
        "id": "color",
        "label": "Base colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "type",
        "label": "Noise type",
        "defaultValue": "fractalNoise",
        "kind": "select",
        "options": [
            {
                "value": "fractalNoise",
                "label": "Fractal"
            },
            {
                "value": "turbulence",
                "label": "Turbulence"
            }
        ]
    }
];

export function NoiseTextureGeneratorPage() {
    return <CssPreviewTool name="Noise Texture Generator" description="Generate tileable SVG noise textures for backgrounds." fields={FIELDS} generate={noiseTexture} filename="noise-texture-generator.css" />;
}
