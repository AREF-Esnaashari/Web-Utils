"use client";

import { VideoConverterPage } from "@/components/tool-kit/video-converter-tool";

export function Mp3ToWavPage() {
    return <VideoConverterPage name="MP3 To WAV" description="Convert MP3 audio to uncompressed WAV in your browser. Files stay on this device." defaultFormat="wav" />;
}
