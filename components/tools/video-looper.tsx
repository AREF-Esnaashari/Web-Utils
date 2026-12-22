"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "loops",
        "label": "Repeats",
        "defaultValue": "3",
        "kind": "range",
        "min": 2,
        "max": 20
    },
    {
        "id": "start",
        "label": "Start (seconds)",
        "defaultValue": "0",
        "kind": "text"
    },
    {
        "id": "end",
        "label": "End (0 = to the end)",
        "defaultValue": "0",
        "kind": "text"
    }
];

export function VideoLooperPage() {
    return <VideoEditTool name="Video Looper" description="Repeat a video or a section of it several times." controls={CONTROLS} suffix="loop" />;
}
