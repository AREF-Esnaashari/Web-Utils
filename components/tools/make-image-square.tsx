"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "mode",
        "label": "Mode",
        "defaultValue": "pad",
        "kind": "select",
        "options": [
            {
                "value": "pad",
                "label": "Pad (keep everything)"
            },
            {
                "value": "crop",
                "label": "Crop the centre"
            }
        ]
    },
    {
        "id": "background",
        "label": "Padding",
        "defaultValue": "transparent",
        "kind": "select",
        "options": [
            {
                "value": "transparent",
                "label": "Transparent"
            },
            {
                "value": "#ffffff",
                "label": "White"
            },
            {
                "value": "#000000",
                "label": "Black"
            }
        ]
    }
];

export function MakeImageSquarePage() {
    return <ImageFilterTool name="Make Image Square" description="Make any image square by padding or cropping." controls={CONTROLS} filter="square" />;
}
