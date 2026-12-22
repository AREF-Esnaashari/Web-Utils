"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "radius",
        "label": "Corner radius (%)",
        "defaultValue": "15",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function RoundedCornersPage() {
    return <ImageFilterTool name="Rounded Corners" description="Round the corners of an image with a transparent background." controls={CONTROLS} filter="rounded-corners" />;
}
