"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";

const CONTROLS: AudioControl[] = [];

export function FlacToMp3Page() {
    return <AudioTool name="FLAC To MP3" description="Convert lossless FLAC files to MP3." controls={CONTROLS} mode="process" defaultFormat="mp3" />;
}
