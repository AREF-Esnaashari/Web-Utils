"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [];

export function ReverseAudioPage() {
    return <AudioTool name="Reverse Audio" description="Play any audio file backwards." controls={CONTROLS} mode="process" op="reverse" />;
}
