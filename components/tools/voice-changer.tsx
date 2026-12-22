"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "preset",
        "label": "Effect",
        "defaultValue": "chipmunk",
        "kind": "select",
        "options": [
            {
                "value": "chipmunk",
                "label": "Chipmunk"
            },
            {
                "value": "deep",
                "label": "Deep"
            },
            {
                "value": "robot",
                "label": "Robot"
            },
            {
                "value": "telephone",
                "label": "Telephone"
            },
            {
                "value": "echo",
                "label": "Echo"
            },
            {
                "value": "cave",
                "label": "Cave"
            }
        ]
    }
];

export function VoiceChangerPage() {
    return <AudioTool name="Voice Changer" description="Change your voice: chipmunk, deep, robot, telephone, echo or cave." controls={CONTROLS} mode="process" op="voice" />;
}
