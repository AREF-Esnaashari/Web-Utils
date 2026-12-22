"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "bpm",
        "label": "Tempo (BPM)",
        "defaultValue": "120",
        "kind": "range",
        "min": 20,
        "max": 300
    },
    {
        "id": "beats",
        "label": "Beats per bar",
        "defaultValue": "4",
        "kind": "range",
        "min": 1,
        "max": 12
    },
    {
        "id": "bars",
        "label": "Bars",
        "defaultValue": "8",
        "kind": "range",
        "min": 1,
        "max": 64
    },
    {
        "id": "accent",
        "label": "Accent the first beat",
        "defaultValue": "true",
        "kind": "checkbox"
    },
    {
        "id": "volume",
        "label": "Volume (%)",
        "defaultValue": "70",
        "kind": "range",
        "min": 1,
        "max": 100
    }
];

export function MetronomePage() {
    return <AudioTool name="Metronome" description="Generate a metronome click track at any tempo and time signature." controls={CONTROLS} mode="synth" op="metronome" filename="metronome" />;
}
