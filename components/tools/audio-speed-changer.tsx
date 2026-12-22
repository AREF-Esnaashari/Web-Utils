"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "rate",
        "label": "Speed (×)",
        "defaultValue": "1.25",
        "kind": "range",
        "min": 0.25,
        "max": 3,
        "step": 0.05
    }
];

export function AudioSpeedChangerPage() {
    return <AudioTool name="Audio Speed Changer" description="Speed up or slow down audio (pitch changes with speed)." controls={CONTROLS} mode="process" op="speed" />;
}
