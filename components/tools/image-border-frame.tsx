"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "size",
        "label": "Border size (%)",
        "defaultValue": "4",
        "kind": "range",
        "min": 0,
        "max": 30
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "radius",
        "label": "Corner radius (%)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 50
    }
];

export function ImageBorderFramePage() {
    return <ImageFilterTool name="Image Border Frame" description="Add a coloured border or frame around an image." controls={CONTROLS} filter="border" />;
}
