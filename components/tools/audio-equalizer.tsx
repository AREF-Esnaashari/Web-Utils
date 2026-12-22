"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "bass",
        "label": "Bass (120 Hz shelf, dB)",
        "defaultValue": "0",
        "kind": "range",
        "min": -15,
        "max": 15,
        "step": 0.5
    },
    {
        "id": "mid",
        "label": "Mids (1 kHz, dB)",
        "defaultValue": "0",
        "kind": "range",
        "min": -15,
        "max": 15,
        "step": 0.5
    },
    {
        "id": "treble",
        "label": "Treble (6 kHz shelf, dB)",
        "defaultValue": "0",
        "kind": "range",
        "min": -15,
        "max": 15,
        "step": 0.5
    }
];

export function AudioEqualizerPage() {
    return <AudioTool name="Audio Equalizer" description="Boost or cut bass, mids and treble." controls={CONTROLS} mode="process" op="eq" />;
}
