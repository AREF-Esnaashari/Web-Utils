"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "base",
        "label": "Carrier (Hz)",
        "defaultValue": "200",
        "kind": "range",
        "min": 40,
        "max": 1000
    },
    {
        "id": "beat",
        "label": "Beat (Hz)",
        "defaultValue": "10",
        "kind": "range",
        "min": 0.5,
        "max": 40,
        "step": 0.5
    },
    {
        "id": "duration",
        "label": "Duration (s)",
        "defaultValue": "120",
        "kind": "range",
        "min": 10,
        "max": 600,
        "step": 10
    },
    {
        "id": "volume",
        "label": "Volume (%)",
        "defaultValue": "40",
        "kind": "range",
        "min": 1,
        "max": 100
    }
];

export function BinauralBeatsPage() {
    return <AudioTool name="Binaural Beats" description="Generate binaural beats for focus, relaxation or sleep." controls={CONTROLS} mode="synth" op="binaural" filename="binaural" />;
}
