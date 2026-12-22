"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";
import { inspectAudio } from "@/lib/audio/dsp";

const CONTROLS: AudioControl[] = [];

export function AudioInspectorPage() {
    return <AudioTool name="Audio Inspector" description="See an audio file's duration, sample rate, channels, peak, RMS and loudness." controls={CONTROLS} mode="report" report={inspectAudio} />;
}
