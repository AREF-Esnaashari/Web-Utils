"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "target",
        "label": "Target peak (dBFS)",
        "defaultValue": "-1",
        "kind": "range",
        "min": -12,
        "max": 0,
        "step": 0.5
    }
];

export function NormalizeAudioPage() {
    return <AudioTool name="Normalize Audio" description="Raise or lower audio so its loudest peak hits a target level." controls={CONTROLS} mode="process" op="normalize" />;
}
