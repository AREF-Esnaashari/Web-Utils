"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { gifFrameExtractor } from "@/lib/tools/audio";

export function GifFrameExtractorPage() {
    return (
        <FileTool
            name="GIF Frame Extractor"
            description="GIF Frame Extractor works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => gifFrameExtractor(files, fields, text)}
        />
    );
}
