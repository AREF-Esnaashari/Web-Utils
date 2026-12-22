"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "rotate",
        "label": "Rotate",
        "defaultValue": "90",
        "kind": "select",
        "options": [
            {
                "value": "0",
                "label": "None"
            },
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
                "label": "90° anticlockwise"
            }
        ]
    },
    {
        "id": "flipX",
        "label": "Mirror horizontally",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "flipY",
        "label": "Flip vertically",
        "defaultValue": "false",
        "kind": "checkbox"
    }
];

export function RotateFlipVideoPage() {
    return <VideoEditTool name="Rotate Flip Video" description="Rotate a video 90°, 180° or 270°, or mirror it." controls={CONTROLS} />;
}
