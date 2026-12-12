"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { subtitleSyncShifter } from "@/lib/tools/audio";

export function SubtitleSyncShifterPage() {
    return (
        <FileTool
            name="Subtitle Sync Shifter"
            description="Subtitle Sync Shifter works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => subtitleSyncShifter(files, fields, text)}
        />
    );
}
