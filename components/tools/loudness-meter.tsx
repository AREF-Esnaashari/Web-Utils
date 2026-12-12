"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { loudnessMeter } from "@/lib/tools/audio";

export function LoudnessMeterPage() {
    return (
        <FileTool
            name="Loudness Meter"
            description="Loudness Meter works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => loudnessMeter(files, fields, text)}
        />
    );
}
