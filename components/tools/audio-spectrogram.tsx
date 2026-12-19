"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { audioSpectrogram } from "@/lib/tools/audio";

export function AudioSpectrogramPage() {
    return (
        <FileTool
            name="Audio Spectrogram"
            description="Audio Spectrogram works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => audioSpectrogram(files, fields, text)}
        />
    );
}
