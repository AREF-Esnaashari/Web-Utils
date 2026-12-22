"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "from",
        "label": "Colour to replace",
        "defaultValue": "#ff0000",
        "kind": "color"
    },
    {
        "id": "to",
        "label": "New colour",
        "defaultValue": "#0000ff",
        "kind": "color"
    },
    {
        "id": "tolerance",
        "label": "Tolerance (%)",
        "defaultValue": "20",
        "kind": "range",
        "min": 1,
        "max": 80
    }
];

export function ReplaceColorPage() {
    return <ImageFilterTool name="Replace Color" description="Replace one colour in an image with another." controls={CONTROLS} filter="replace-color" />;
}
