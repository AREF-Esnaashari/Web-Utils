"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "ratio",
        "label": "Aspect ratio",
        "defaultValue": "1:1",
        "kind": "select",
        "options": [
            {
                "value": "1:1",
                "label": "1:1 square"
            },
            {
                "value": "4:3",
                "label": "4:3"
            },
            {
                "value": "3:2",
                "label": "3:2"
            },
            {
                "value": "16:9",
                "label": "16:9"
            },
            {
                "value": "21:9",
                "label": "21:9"
            },
            {
                "value": "9:16",
                "label": "9:16 vertical"
            },
            {
                "value": "4:5",
                "label": "4:5 portrait"
            },
            {
                "value": "2:3",
                "label": "2:3"
            },
            {
                "value": "3:4",
                "label": "3:4"
            }
        ]
    },
    {
        "id": "position",
        "label": "Keep",
        "defaultValue": "center",
        "kind": "select",
        "options": [
            {
                "value": "start",
                "label": "Left or top"
            },
            {
                "value": "center",
                "label": "Centre"
            },
            {
                "value": "end",
                "label": "Right or bottom"
            }
        ]
    }
];

export function ImageCropperPage() {
    return <ImageFilterTool name="Image Cropper" description="Crop images to an exact aspect ratio such as 1:1, 16:9 or 4:5." controls={CONTROLS} filter="crop-ratio" />;
}
