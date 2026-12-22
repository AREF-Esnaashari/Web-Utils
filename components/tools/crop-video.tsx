"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "ratio",
        "label": "Aspect ratio",
        "defaultValue": "original",
        "kind": "select",
        "options": [
            {
                "value": "original",
                "label": "Custom edges"
            },
            {
                "value": "16:9",
                "label": "16:9"
            },
            {
                "value": "9:16",
                "label": "9:16 vertical"
            },
            {
                "value": "1:1",
                "label": "1:1 square"
            },
            {
                "value": "4:5",
                "label": "4:5"
            },
            {
                "value": "4:3",
                "label": "4:3"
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
    },
    {
        "id": "cropLeft",
        "label": "Left (%)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 45
    },
    {
        "id": "cropRight",
        "label": "Right (%)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 45
    },
    {
        "id": "cropTop",
        "label": "Top (%)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 45
    },
    {
        "id": "cropBottom",
        "label": "Bottom (%)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 45
    }
];

export function CropVideoPage() {
    return <VideoEditTool name="Crop Video" description="Crop a video to 16:9, 9:16, 1:1, 4:5 or custom edges." controls={CONTROLS} />;
}
