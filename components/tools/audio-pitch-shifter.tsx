"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "semitones",
        "label": "Semitones",
        "defaultValue": "0",
        "kind": "range",
        "min": -12,
        "max": 12,
        "step": 1
    },
    {
        "id": "cents",
        "label": "Fine tune (cents)",
        "defaultValue": "0",
        "kind": "range",
        "min": -100,
        "max": 100,
        "step": 1
    }
];

export function AudioPitchShifterPage() {
    return <AudioTool name="Audio Pitch Shifter" description="Raise or lower the pitch of audio while keeping its length." controls={CONTROLS} mode="process" op="pitch" />;
}
