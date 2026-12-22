"use client";

import { AudioTool, type AudioControl } from "@/components/tool-kit/audio-tool";
import { bpmReport } from "@/lib/audio/dsp";

const CONTROLS: AudioControl[] = [];

export function BpmDetectorPage() {
    return <AudioTool name="BPM Detector" description="Detect the tempo (BPM) of a song." controls={CONTROLS} mode="report" report={bpmReport} />;
}
