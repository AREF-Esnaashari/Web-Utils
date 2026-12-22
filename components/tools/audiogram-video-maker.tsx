"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "resolution",
        "label": "Size",
        "defaultValue": "1080x1080",
        "kind": "select",
        "options": [
            {
                "value": "1080x1080",
                "label": "Square 1080"
            },
            {
                "value": "1080x1920",
                "label": "Vertical 1080×1920"
            },
            {
                "value": "1920x1080",
                "label": "Wide 1920×1080"
            }
        ]
    },
    {
        "id": "text",
        "label": "Title",
        "defaultValue": "",
        "kind": "text"
    },
    {
        "id": "bars",
        "label": "Bars",
        "defaultValue": "48",
        "kind": "range",
        "min": 8,
        "max": 128
    },
    {
        "id": "color",
        "label": "Bar colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#111827",
        "kind": "color"
    },
    {
        "id": "maxSeconds",
        "label": "Maximum length (seconds)",
        "defaultValue": "60",
        "kind": "range",
        "min": 5,
        "max": 600,
        "step": 5
    }
];

export function AudiogramVideoMakerPage() {
    return <VideoEditTool name="Audiogram Video Maker" description="Turn audio into a video with animated level bars for social media." controls={CONTROLS} mode="audiogram" suffix="audiogram" />;
}
