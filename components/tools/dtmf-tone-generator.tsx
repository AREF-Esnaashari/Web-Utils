"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "digits",
        "label": "Digits",
        "defaultValue": "555-0123",
        "kind": "text",
        "hint": "0-9, *, #, A-D; comma = pause"
    },
    {
        "id": "toneMs",
        "label": "Tone length (ms)",
        "defaultValue": "120",
        "kind": "range",
        "min": 40,
        "max": 500,
        "step": 10
    },
    {
        "id": "gapMs",
        "label": "Gap (ms)",
        "defaultValue": "80",
        "kind": "range",
        "min": 20,
        "max": 500,
        "step": 10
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

export function DtmfToneGeneratorPage() {
    return <AudioTool name="DTMF Tone Generator" description="Generate telephone touch-tone (DTMF) sounds for any number." controls={CONTROLS} mode="synth" op="dtmf" filename="dtmf" />;
}
