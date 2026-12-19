"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { subtitleConverter } from "@/lib/tools/audio";

export function SubtitleConverterPage() {
    return (
        <FileTool
            name="Subtitle Converter"
            description="Subtitle Converter works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => subtitleConverter(files, fields, text)}
        />
    );
}
