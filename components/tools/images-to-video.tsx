"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "resolution",
        "label": "Resolution",
        "defaultValue": "1280x720",
        "kind": "select",
        "options": [
            {
                "value": "1920x1080",
                "label": "1920×1080"
            },
            {
                "value": "1280x720",
                "label": "1280×720"
            },
            {
                "value": "1080x1080",
                "label": "1080×1080 square"
            },
            {
                "value": "1080x1920",
                "label": "1080×1920 vertical"
            }
        ]
    },
    {
        "id": "seconds",
        "label": "Seconds per image",
        "defaultValue": "3",
        "kind": "range",
        "min": 1,
        "max": 15,
        "step": 0.5
    },
    {
        "id": "fade",
        "label": "Crossfade (seconds)",
        "defaultValue": "0.5",
        "kind": "range",
        "min": 0,
        "max": 3,
        "step": 0.1
    },
    {
        "id": "fit",
        "label": "Fit",
        "defaultValue": "contain",
        "kind": "select",
        "options": [
            {
                "value": "contain",
                "label": "Fit inside"
            },
            {
                "value": "cover",
                "label": "Fill and crop"
            }
        ]
    },
    {
        "id": "zoom",
        "label": "Slow zoom",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#000000",
        "kind": "color"
    }
];

export function ImagesToVideoPage() {
    return <VideoEditTool name="Images To Video" description="Turn photos into a slideshow video with fades and music." controls={CONTROLS} mode="slideshow" suffix="slideshow" />;
}
