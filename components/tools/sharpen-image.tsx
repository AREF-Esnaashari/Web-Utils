"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "amount",
        "label": "Amount (%)",
        "defaultValue": "80",
        "kind": "range",
        "min": 0,
        "max": 300
    },
    {
        "id": "radius",
        "label": "Radius (px)",
        "defaultValue": "1",
        "kind": "range",
        "min": 1,
        "max": 10
    }
];

export function SharpenImagePage() {
    return <ImageFilterTool name="Sharpen Image" description="Sharpen blurry photos with an unsharp mask." controls={CONTROLS} filter="sharpen" />;
}
