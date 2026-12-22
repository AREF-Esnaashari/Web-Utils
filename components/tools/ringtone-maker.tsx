"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "start",
        "label": "Start (seconds)",
        "defaultValue": "30",
        "kind": "text"
    },
    {
        "id": "length",
        "label": "Length (s)",
        "defaultValue": "30",
        "kind": "range",
        "min": 5,
        "max": 40
    },
    {
        "id": "fadeOut",
        "label": "Fade out (s)",
        "defaultValue": "2",
        "kind": "range",
        "min": 0,
        "max": 5,
        "step": 0.5
    }
];

export function RingtoneMakerPage() {
    return <AudioTool name="Ringtone Maker" description="Cut a 30-second ringtone from any song with a fade-out." controls={CONTROLS} mode="process" op="ringtone" defaultFormat="mp3" />;
}
