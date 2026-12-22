"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "color",
        "label": "Background colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "tolerance",
        "label": "Tolerance (%)",
        "defaultValue": "15",
        "kind": "range",
        "min": 1,
        "max": 60
    }
];

export function RemoveSolidBackgroundPage() {
    return <ImageFilterTool name="Remove Solid Background" description="Remove a solid-colour background from an image." controls={CONTROLS} filter="remove-color" />;
}
