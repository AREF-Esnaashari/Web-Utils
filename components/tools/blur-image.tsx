"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "radius",
        "label": "Radius (px)",
        "defaultValue": "4",
        "kind": "range",
        "min": 0,
        "max": 50
    }
];

export function BlurImagePage() {
    return <ImageFilterTool name="Blur Image" description="Blur an image with an adjustable radius." controls={CONTROLS} filter="blur" />;
}
