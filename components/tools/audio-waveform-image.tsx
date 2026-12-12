"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { audioWaveformImage } from "@/lib/tools/audio";

export function AudioWaveformImagePage() {
    return (
        <FileTool
            name="Audio Waveform Image"
            description="Audio Waveform Image works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => audioWaveformImage(files, fields, text)}
        />
    );
}
