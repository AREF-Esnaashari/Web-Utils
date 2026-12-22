"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [];

export function AudioToWavPage() {
    return <AudioTool name="Audio To WAV" description="Convert MP3, M4A, OGG, FLAC and other audio to WAV." controls={CONTROLS} mode="process" />;
}
