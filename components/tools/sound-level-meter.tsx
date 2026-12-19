"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { soundLevelMeter } from "@/lib/tools/audio";

export function SoundLevelMeterPage() {
    return (
        <FileTool
            name="Sound Level Meter"
            description="Sound Level Meter works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => soundLevelMeter(files, fields, text)}
        />
    );
}
