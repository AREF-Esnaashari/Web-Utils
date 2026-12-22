"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { glassmorphism } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "blur",
        "label": "Blur",
        "defaultValue": "12",
        "kind": "number",
        "min": 0,
        "max": 40
    },
    {
        "id": "transparency",
        "label": "Transparency (%)",
        "defaultValue": "25",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "saturation",
        "label": "Saturation (%)",
        "defaultValue": "160",
        "kind": "number",
        "min": 100,
        "max": 200
    },
    {
        "id": "radius",
        "label": "Corner radius",
        "defaultValue": "20",
        "kind": "number",
        "min": 0,
        "max": 60
    },
    {
        "id": "color",
        "label": "Glass colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    }
];

export function GlassmorphismGeneratorPage() {
    return <CssPreviewTool name="Glassmorphism Generator" description="Create frosted-glass CSS cards with backdrop blur." fields={FIELDS} generate={glassmorphism} filename="glassmorphism-generator.css" />;
}
