"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "rate",
        "label": "Speed (×)",
        "defaultValue": "1.25",
        "kind": "range",
        "min": 1.05,
        "max": 1.6,
        "step": 0.01
    }
];

export function NightcoreMakerPage() {
    return <AudioTool name="Nightcore Maker" description="Make nightcore versions: faster and higher-pitched." controls={CONTROLS} mode="process" op="nightcore" />;
}
