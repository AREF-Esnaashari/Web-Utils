"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { videoFrameExtractor } from "@/lib/tools/audio";

export function VideoFrameExtractorPage() {
    return (
        <FileTool
            name="Video Frame Extractor"
            description="Video Frame Extractor works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => videoFrameExtractor(files, fields, text)}
        />
    );
}
