"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";
import { loudnessReport } from "@/lib/audio/dsp";

const CONTROLS: AudioControl[] = [];

export function LoudnessMeterPage() {
    return <AudioTool name="Loudness Meter" description="Measure integrated loudness (LUFS) and the gain needed for Spotify, Apple Music and broadcast." controls={CONTROLS} mode="report" report={loudnessReport} />;
}
