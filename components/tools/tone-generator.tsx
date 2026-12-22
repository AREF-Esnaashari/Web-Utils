"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "frequency",
        "label": "Frequency (Hz)",
        "defaultValue": "440",
        "kind": "range",
        "min": 20,
        "max": 20000
    },
    {
        "id": "shape",
        "label": "Waveform",
        "defaultValue": "sine",
        "kind": "select",
        "options": [
            {
                "value": "sine",
                "label": "sine"
            },
            {
                "value": "square",
                "label": "square"
            },
            {
                "value": "sawtooth",
                "label": "sawtooth"
            },
            {
                "value": "triangle",
                "label": "triangle"
            }
        ]
    },
    {
        "id": "duration",
        "label": "Duration (s)",
        "defaultValue": "3",
        "kind": "range",
        "min": 0.5,
        "max": 60,
        "step": 0.5
    },
    {
        "id": "volume",
        "label": "Volume (%)",
        "defaultValue": "50",
        "kind": "range",
        "min": 1,
        "max": 100
    }
];

export function ToneGeneratorPage() {
    return <AudioTool name="Tone Generator" description="Generate sine, square, sawtooth and triangle tones at any frequency." controls={CONTROLS} mode="synth" op="tone" filename="tone" />;
}
