"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "fadeIn",
        "label": "Fade in (s)",
        "defaultValue": "2",
        "kind": "range",
        "min": 0,
        "max": 30,
        "step": 0.1
    },
    {
        "id": "fadeOut",
        "label": "Fade out (s)",
        "defaultValue": "3",
        "kind": "range",
        "min": 0,
        "max": 30,
        "step": 0.1
    },
    {
        "id": "curve",
        "label": "Curve",
        "defaultValue": "smooth",
        "kind": "select",
        "options": [
            {
                "value": "linear",
                "label": "Linear"
            },
            {
                "value": "smooth",
                "label": "Smooth (S-curve)"
            },
            {
                "value": "exponential",
                "label": "Exponential"
            }
        ]
    }
];

export function AudioFadePage() {
    return <AudioTool name="Audio Fade" description="Add fade-in and fade-out to the start and end of audio." controls={CONTROLS} mode="process" op="fade" />;
}
