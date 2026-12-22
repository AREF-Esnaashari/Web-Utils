"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "size",
        "label": "Resolution",
        "defaultValue": "1280",
        "kind": "select",
        "options": [
            {
                "value": "original",
                "label": "Original"
            },
            {
                "value": "1920",
                "label": "1080p"
            },
            {
                "value": "1280",
                "label": "720p"
            },
            {
                "value": "854",
                "label": "480p"
            },
            {
                "value": "640",
                "label": "360p"
            }
        ]
    },
    {
        "id": "quality",
        "label": "Quality",
        "defaultValue": "balanced",
        "kind": "select",
        "options": [
            {
                "value": "high",
                "label": "High"
            },
            {
                "value": "balanced",
                "label": "Balanced"
            },
            {
                "value": "small",
                "label": "Small"
            },
            {
                "value": "tiny",
                "label": "Tiny"
            }
        ]
    },
    {
        "id": "targetMb",
        "label": "Target size in MB (optional)",
        "defaultValue": "",
        "kind": "text"
    }
];

export function CompressVideoPage() {
    return <VideoEditTool name="Compress Video" description="Make video files smaller by lowering the resolution and bitrate." controls={CONTROLS} suffix="compressed" />;
}
