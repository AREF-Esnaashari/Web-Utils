"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { stereoMonoConverter } from "@/lib/tools/audio";

export function StereoMonoConverterPage() {
    return (
        <FileTool
            name="Stereo Mono Converter"
            description="Convert a stereo or multi-channel WAV file to mono in this browser. Files stay on your device."
            accept="audio/wav,audio/x-wav,audio/wave,.wav"
            runTool={stereoMonoConverter}
        />
    );
}
