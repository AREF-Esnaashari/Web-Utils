"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { videoThumbnailGrid } from "@/lib/tools/audio";

export function VideoThumbnailGridPage() {
    return (
        <FileTool
            name="Video Thumbnail Grid"
            description="Video Thumbnail Grid works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => videoThumbnailGrid(files, fields, text)}
        />
    );
}
