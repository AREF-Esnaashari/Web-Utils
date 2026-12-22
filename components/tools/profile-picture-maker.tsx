"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "shape",
        "label": "Shape",
        "defaultValue": "circle",
        "kind": "select",
        "options": [
            {
                "value": "circle",
                "label": "Circle"
            },
            {
                "value": "rounded",
                "label": "Rounded square"
            },
            {
                "value": "square",
                "label": "Square"
            }
        ]
    },
    {
        "id": "size",
        "label": "Size (px)",
        "defaultValue": "512",
        "kind": "range",
        "min": 64,
        "max": 2048,
        "step": 8
    },
    {
        "id": "ring",
        "label": "Ring width (%)",
        "defaultValue": "4",
        "kind": "range",
        "min": 0,
        "max": 20
    },
    {
        "id": "ringColor",
        "label": "Ring colour",
        "defaultValue": "#2563eb",
        "kind": "color"
    },
    {
        "id": "transparent",
        "label": "Transparent background",
        "defaultValue": "true",
        "kind": "checkbox"
    },
    {
        "id": "background",
        "label": "Background colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    }
];

export function ProfilePictureMakerPage() {
    return <ImageFilterTool name="Profile Picture Maker" description="Make round or square profile pictures with an optional coloured ring." controls={CONTROLS} filter="profile" defaultFormat="png" />;
}
