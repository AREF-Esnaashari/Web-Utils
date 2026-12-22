"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "db",
        "label": "Change (dB)",
        "defaultValue": "6",
        "kind": "range",
        "min": -30,
        "max": 30,
        "step": 0.5
    },
    {
        "id": "limit",
        "label": "Soft-limit peaks to avoid clipping",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function AudioVolumePage() {
    return <AudioTool name="Audio Volume" description="Make audio louder or quieter by a set number of decibels." controls={CONTROLS} mode="process" op="gain" />;
}
