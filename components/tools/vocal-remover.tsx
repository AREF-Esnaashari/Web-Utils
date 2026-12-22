"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [
    {
        "id": "keepBass",
        "label": "Keep bass and kick drum",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function VocalRemoverPage() {
    return <AudioTool name="Vocal Remover" description="Remove centre-panned vocals to make a karaoke track." controls={CONTROLS} mode="process" op="vocals" />;
}
