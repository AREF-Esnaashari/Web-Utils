"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imagesToGif } from "@/lib/tools/audio";

export function ImagesToGifPage() {
    return (
        <FileTool
            name="Images To GIF"
            description="Images To GIF works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => imagesToGif(files, fields, text)}
        />
    );
}
