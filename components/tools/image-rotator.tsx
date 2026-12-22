"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "degrees",
        "label": "Rotation",
        "defaultValue": "90",
        "kind": "select",
        "options": [
            {
                "value": "90",
                "label": "90° clockwise"
            },
            {
                "value": "180",
                "label": "180°"
            },
            {
                "value": "270",
                "label": "90° counter-clockwise"
            }
        ]
    }
];

export function ImageRotatorPage() {
    return <ImageFilterTool name="Image Rotator" description="Rotate images by 90, 180 or 270 degrees." controls={CONTROLS} filter="rotate" />;
}
