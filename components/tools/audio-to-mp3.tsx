"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [];

export function AudioToMp3Page() {
    return <AudioTool name="Audio To MP3" description="Convert WAV, M4A, OGG, FLAC and other audio to MP3." controls={CONTROLS} mode="process" defaultFormat="mp3" />;
}
