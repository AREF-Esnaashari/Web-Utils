"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "strength",
        "label": "Strength (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 10,
        "max": 400
    },
    {
        "id": "invert",
        "label": "Dark lines on white",
        "defaultValue": "false",
        "kind": "checkbox"
    }
];

export function EdgeDetectionPage() {
    return <ImageFilterTool name="Edge Detection" description="Find edges in an image with the Sobel operator." controls={CONTROLS} filter="edge-detection" />;
}
