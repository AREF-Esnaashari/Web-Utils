"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "direction",
        "label": "Flip",
        "defaultValue": "horizontal",
        "kind": "select",
        "options": [
            {
                "value": "horizontal",
                "label": "Horizontal (mirror)"
            },
            {
                "value": "vertical",
                "label": "Vertical (upside down)"
            }
        ]
    }
];

export function ImageFlipperPage() {
    return <ImageFilterTool name="Image Flipper" description="Flip images horizontally or vertically." controls={CONTROLS} filter="flip" />;
}
