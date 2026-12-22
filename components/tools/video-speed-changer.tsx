"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "speed",
        "label": "Speed (%)",
        "defaultValue": "200",
        "kind": "range",
        "min": 25,
        "max": 400,
        "step": 5
    },
    {
        "id": "keepPitch",
        "label": "Keep audio pitch",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function VideoSpeedChangerPage() {
    return <VideoEditTool name="Video Speed Changer" description="Speed up or slow down a video from 0.25× to 4×." controls={CONTROLS} suffix="speed" />;
}
