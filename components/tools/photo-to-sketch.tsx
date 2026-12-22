"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "detail",
        "label": "Line softness",
        "defaultValue": "8",
        "kind": "range",
        "min": 1,
        "max": 30
    }
];

export function PhotoToSketchPage() {
    return <ImageFilterTool name="Photo To Sketch" description="Turn a photo into a pencil sketch." controls={CONTROLS} filter="sketch" />;
}
