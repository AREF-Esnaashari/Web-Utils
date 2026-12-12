"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { tapTempo } from "@/lib/tools/audio";

export function TapTempoPage() {
    return (
        <FileTool
            name="Tap Tempo"
            description="Tap Tempo works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => tapTempo(files, fields, text)}
        />
    );
}
