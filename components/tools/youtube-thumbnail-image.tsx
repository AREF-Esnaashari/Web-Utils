"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { youtubeThumbnailImage } from "@/lib/tools/image";

export function YoutubeThumbnailImagePage() {
    return (
        <FileTool
            name="Youtube Thumbnail Image"
            description="Youtube Thumbnail Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => youtubeThumbnailImage(files, fields, text)}
        />
    );
}
