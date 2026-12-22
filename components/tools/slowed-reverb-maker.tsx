"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "rate",
        "label": "Speed (×)",
        "defaultValue": "0.85",
        "kind": "range",
        "min": 0.6,
        "max": 1,
        "step": 0.01
    },
    {
        "id": "mix",
        "label": "Reverb amount (%)",
        "defaultValue": "40",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function SlowedReverbMakerPage() {
    return <AudioTool name="Slowed Reverb Maker" description="Make slowed + reverb versions of songs." controls={CONTROLS} mode="process" op="slowed-reverb" />;
}
