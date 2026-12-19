"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { videoMetadata } from "@/lib/tools/audio";

export function VideoMetadataPage() {
    return (
        <FileTool
            name="Video Metadata"
            description="Video Metadata works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => videoMetadata(files, fields, text)}
        />
    );
}
