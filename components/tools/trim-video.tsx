"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "start",
        "label": "Start (seconds or m:ss)",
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

export function TrimVideoPage() {
    return <VideoEditTool name="Trim Video" description="Cut a video to a start and end time." controls={CONTROLS} />;
}
