"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "threshold",
        "label": "Silence below (dB)",
        "defaultValue": "-45",
        "kind": "range",
        "min": -80,
        "max": -10
    },
    {
        "id": "minSilence",
        "label": "Shortest gap to cut (s)",
        "defaultValue": "0.5",
        "kind": "range",
        "min": 0.1,
        "max": 5,
        "step": 0.1
    },
    {
        "id": "keep",
        "label": "Silence to keep at each cut (s)",
        "defaultValue": "0.1",
        "kind": "range",
        "min": 0,
        "max": 1,
        "step": 0.05
    }
];

export function RemoveSilencePage() {
    return <AudioTool name="Remove Silence" description="Cut silent gaps out of recordings, podcasts and voice notes." controls={CONTROLS} mode="process" op="silence" />;
}
