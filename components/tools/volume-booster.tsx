"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "db",
        "label": "Boost (dB)",
        "defaultValue": "9",
        "kind": "range",
        "min": 0,
        "max": 30,
        "step": 0.5
    },
    {
        "id": "limit",
        "label": "Soft-limit peaks",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function VolumeBoosterPage() {
    return <AudioTool name="Volume Booster" description="Boost quiet audio without harsh clipping." controls={CONTROLS} mode="process" op="gain" />;
}
