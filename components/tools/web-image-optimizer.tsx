"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "mode",
        "label": "Mode",
        "defaultValue": "max",
        "kind": "select",
        "options": [
            {
                "value": "max",
                "label": "Maximum side"
            },
            {
                "value": "percent",
                "label": "Percentage"
            }
        ]
    },
    {
        "id": "maxSide",
        "label": "Maximum side (px)",
        "defaultValue": "1920",
        "kind": "range",
        "min": 16,
        "max": 8000
    },
    {
        "id": "percent",
        "label": "Percent",
        "defaultValue": "100",
        "kind": "range",
        "min": 1,
        "max": 100
    }
];

export function WebImageOptimizerPage() {
    return <ImageFilterTool name="Web Image Optimizer" description="Resize and compress images for the web in one step." controls={CONTROLS} filter="resize" defaultFormat="webp" />;
}
