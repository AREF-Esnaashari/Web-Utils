"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { meshGradient } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "base",
        "label": "Base colour",
        "defaultValue": "#0f172a",
        "kind": "color"
    },
    {
        "id": "c1",
        "label": "Top left",
        "defaultValue": "#8b5cf6",
        "kind": "color"
    },
    {
        "id": "c2",
        "label": "Top right",
        "defaultValue": "#ec4899",
        "kind": "color"
    },
    {
        "id": "c3",
        "label": "Bottom right",
        "defaultValue": "#f59e0b",
        "kind": "color"
    },
    {
        "id": "c4",
        "label": "Bottom left",
        "defaultValue": "#06b6d4",
        "kind": "color"
    },
    {
        "id": "size",
        "label": "Blob size (%)",
        "defaultValue": "55",
        "kind": "number",
        "min": 20,
        "max": 100
    }
];

export function MeshGradientGeneratorPage() {
    return <CssPreviewTool name="Mesh Gradient Generator" description="Create soft mesh gradients from layered radial gradients." fields={FIELDS} generate={meshGradient} filename="mesh-gradient-generator.css" />;
}
