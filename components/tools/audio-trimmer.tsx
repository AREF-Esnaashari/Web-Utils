"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "start",
        "label": "Start (seconds)",
        "defaultValue": "0",
        "kind": "text"
    },
    {
        "id": "end",
        "label": "End (seconds, 0 = end of file)",
        "defaultValue": "0",
        "kind": "text"
    }
];

export function AudioTrimmerPage() {
    return <AudioTool name="Audio Trimmer" description="Cut audio to a start and end time." controls={CONTROLS} mode="process" op="trim" />;
}
