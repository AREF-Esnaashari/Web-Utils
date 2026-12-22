"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "radius",
        "label": "Radius",
        "defaultValue": "1",
        "kind": "range",
        "min": 1,
        "max": 4
    }
];

export function ImageDenoisePage() {
    return <ImageFilterTool name="Image Denoise" description="Reduce noise and speckles with a median filter." controls={CONTROLS} filter="denoise" />;
}
