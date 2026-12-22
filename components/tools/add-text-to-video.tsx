"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "text",
        "label": "Text",
        "defaultValue": "Your text here",
        "kind": "text"
    },
    {
        "id": "textPosition",
        "label": "Position",
        "defaultValue": "bottom",
        "kind": "select",
        "options": [
            {
                "value": "top",
                "label": "Top"
            },
            {
                "value": "middle",
                "label": "Middle"
            },
            {
                "value": "bottom",
                "label": "Bottom"
            }
        ]
    },
    {
        "id": "fontSize",
        "label": "Text size (% of height)",
        "defaultValue": "6",
        "kind": "range",
        "min": 2,
        "max": 20
    },
    {
        "id": "color",
        "label": "Text colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "box",
        "label": "Dark box behind text",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function AddTextToVideoPage() {
    return <VideoEditTool name="Add Text To Video" description="Burn a caption or title into a video." controls={CONTROLS} suffix="text" />;
}
