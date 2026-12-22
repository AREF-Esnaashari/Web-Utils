"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "level",
        "label": "Threshold",
        "defaultValue": "128",
        "kind": "range",
        "min": 0,
        "max": 255
    }
];

export function ThresholdImagePage() {
    return <ImageFilterTool name="Threshold Image" description="Convert an image to pure black and white at a brightness threshold." controls={CONTROLS} filter="threshold" />;
}
