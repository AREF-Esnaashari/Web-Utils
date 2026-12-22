"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "mode",
        "label": "Mode",
        "defaultValue": "percent",
        "kind": "select",
        "options": [
            {
                "value": "percent",
                "label": "Percentage"
            },
            {
                "value": "max",
                "label": "Maximum side"
            },
            {
                "value": "exact",
                "label": "Width and height"
            }
        ]
    },
    {
        "id": "percent",
        "label": "Percent",
        "defaultValue": "50",
        "kind": "range",
        "min": 1,
        "max": 400
    },
    {
        "id": "maxSide",
        "label": "Maximum side (px)",
        "defaultValue": "1600",
        "kind": "range",
        "min": 16,
        "max": 8000
    },
    {
        "id": "width",
        "label": "Width (px, 0 = auto)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 8000
    },
    {
        "id": "height",
        "label": "Height (px, 0 = auto)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 8000
    },
    {
        "id": "keepAspect",
        "label": "Keep aspect ratio",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function ImageResizerPage() {
    return <ImageFilterTool name="Image Resizer" description="Resize images by percentage, maximum side or exact size." controls={CONTROLS} filter="resize" />;
}
