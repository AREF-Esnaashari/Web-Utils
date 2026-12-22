"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "color",
        "label": "Key colour",
        "defaultValue": "#00ff00",
        "kind": "color"
    },
    {
        "id": "tolerance",
        "label": "Tolerance (%)",
        "defaultValue": "30",
        "kind": "range",
        "min": 0,
        "max": 100
    },
    {
        "id": "softness",
        "label": "Edge softness (%)",
        "defaultValue": "10",
        "kind": "range",
        "min": 1,
        "max": 50
    },
    {
        "id": "despill",
        "label": "Remove colour spill",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function ChromaKeyRemoverPage() {
    return <ImageFilterTool name="Chroma Key Remover" description="Remove green-screen or blue-screen backgrounds." controls={CONTROLS} filter="chroma-key" defaultFormat="png" />;
}
