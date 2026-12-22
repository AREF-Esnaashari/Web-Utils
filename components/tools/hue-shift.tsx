"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "degrees",
        "label": "Hue rotation (°)",
        "defaultValue": "90",
        "kind": "range",
        "min": -180,
        "max": 180
    },
    {
        "id": "saturation",
        "label": "Saturation (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 200
    }
];

export function HueShiftPage() {
    return <ImageFilterTool name="Hue Shift" description="Rotate the colours of an image around the colour wheel." controls={CONTROLS} filter="hue-shift" />;
}
