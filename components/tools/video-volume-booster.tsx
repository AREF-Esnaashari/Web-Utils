"use client";

import { VideoEditTool, type VideoControl } from "@/components/tool-kit/video-edit-tool";

const CONTROLS: VideoControl[] = [
    {
        "id": "volume",
        "label": "Volume change (dB)",
        "defaultValue": "6",
        "kind": "range",
        "min": -30,
        "max": 20,
        "step": 1
    }
];

export function VideoVolumeBoosterPage() {
    return <VideoEditTool name="Video Volume Booster" description="Make a quiet video louder, or turn it down." controls={CONTROLS} suffix="louder" />;
}
