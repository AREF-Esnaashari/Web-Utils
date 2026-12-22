"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "from",
        "label": "From (Hz)",
        "defaultValue": "20",
        "kind": "range",
        "min": 1,
        "max": 20000
    },
    {
        "id": "to",
        "label": "To (Hz)",
        "defaultValue": "20000",
        "kind": "range",
        "min": 1,
        "max": 22000
    },
    {
        "id": "scale",
        "label": "Sweep",
        "defaultValue": "log",
        "kind": "select",
        "options": [
            {
                "value": "log",
                "label": "Logarithmic"
            },
            {
                "value": "linear",
                "label": "Linear"
            }
        ]
    },
    {
        "id": "duration",
        "label": "Duration (s)",
        "defaultValue": "10",
        "kind": "range",
        "min": 1,
        "max": 120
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

export function FrequencySweepPage() {
    return <AudioTool name="Frequency Sweep" description="Generate a sine sweep (chirp) to test speakers and hearing." controls={CONTROLS} mode="synth" op="sweep" filename="sweep" />;
}
