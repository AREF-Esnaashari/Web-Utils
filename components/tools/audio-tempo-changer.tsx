"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "tempo",
        "label": "Tempo (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 25,
        "max": 400,
        "step": 1
    }
];

export function AudioTempoChangerPage() {
    return <AudioTool name="Audio Tempo Changer" description="Speed up or slow down audio without changing its pitch." controls={CONTROLS} mode="process" op="tempo" />;
}
