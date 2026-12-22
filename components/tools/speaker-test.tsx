"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "order",
        "label": "Sequence",
        "defaultValue": "lrb",
        "kind": "select",
        "options": [
            {
                "value": "lrb",
                "label": "Left, right, both"
            },
            {
                "value": "lr",
                "label": "Left, right"
            },
            {
                "value": "b",
                "label": "Both"
            }
        ]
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

export function SpeakerTestPage() {
    return <AudioTool name="Speaker Test" description="Test your left and right speakers or headphones." controls={CONTROLS} mode="synth" op="speaker" filename="speaker-test" />;
}
