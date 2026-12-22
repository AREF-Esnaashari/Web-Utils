"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "color",
        "label": "Noise",
        "defaultValue": "pink",
        "kind": "select",
        "options": [
            {
                "value": "white",
                "label": "White"
            },
            {
                "value": "pink",
                "label": "Pink"
            },
            {
                "value": "brown",
                "label": "Brown"
            }
        ]
    },
    {
        "id": "duration",
        "label": "Duration (s)",
        "defaultValue": "30",
        "kind": "range",
        "min": 5,
        "max": 600,
        "step": 5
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

export function NoiseGeneratorPage() {
    return <AudioTool name="Noise Generator" description="Generate white, pink or brown noise for focus, sleep or testing." controls={CONTROLS} mode="synth" op="noise" filename="noise" />;
}
