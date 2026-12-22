"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "color",
        "label": "Tint colour",
        "defaultValue": "#ff6600",
        "kind": "color"
    },
    {
        "id": "amount",
        "label": "Strength (%)",
        "defaultValue": "60",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function ColorizeImagePage() {
    return <ImageFilterTool name="Colorize Image" description="Tint an image with any colour." controls={CONTROLS} filter="colorize" />;
}
