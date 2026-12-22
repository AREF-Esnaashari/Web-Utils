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
            },
            {
                "value": "original",
                "label": "Original"
            }
        ]
    }
];

export function ResizeVideoPage() {
    return <VideoEditTool name="Resize Video" description="Scale videos down to 1080p, 720p, 480p or 360p." controls={CONTROLS} />;
}
