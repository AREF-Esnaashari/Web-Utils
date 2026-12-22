"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "threshold",
        "label": "White threshold",
        "defaultValue": "235",
        "kind": "range",
        "min": 150,
        "max": 255
    },
    {
        "id": "softness",
        "label": "Edge softness",
        "defaultValue": "20",
        "kind": "range",
        "min": 1,
        "max": 80
    }
];

export function RemoveWhiteBackgroundPage() {
    return <ImageFilterTool name="Remove White Background" description="Make the white background of an image transparent." controls={CONTROLS} filter="remove-white" />;
}
