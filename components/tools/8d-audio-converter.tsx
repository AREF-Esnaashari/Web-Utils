"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "rate",
        "label": "Rotation speed (Hz)",
        "defaultValue": "0.15",
        "kind": "range",
        "min": 0.02,
        "max": 1,
        "step": 0.01
    },
    {
        "id": "depth",
        "label": "Width (%)",
        "defaultValue": "90",
        "kind": "range",
        "min": 10,
        "max": 100
    }
];

export function Tool8dAudioConverterPage() {
    return <AudioTool name="8D Audio Converter" description="Turn songs into 8D audio that circles around your head." controls={CONTROLS} mode="process" op="8d" />;
}
