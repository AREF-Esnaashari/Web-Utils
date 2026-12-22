"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "size",
        "label": "Resolution",
        "defaultValue": "original",
        "kind": "select",
        "options": [
            {
                "value": "original",
                "label": "Original"
            },
            {
                "value": "1920",
                "label": "1080p (1920)"
            },
            {
                "value": "1280",
                "label": "720p (1280)"
            },
            {
                "value": "854",
                "label": "480p (854)"
            },
            {
                "value": "640",
                "label": "360p (640)"
            }
        ]
    }
];

export function MuteVideoPage() {
    return <VideoEditTool name="Mute Video" description="Remove the sound from a video." controls={CONTROLS} fixed={{"mute":true}} suffix="muted" />;
}
