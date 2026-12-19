"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { youtubeBannerImage } from "@/lib/tools/image";

export function YoutubeBannerImagePage() {
    return (
        <FileTool
            name="Youtube Banner Image"
            description="Youtube Banner Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => youtubeBannerImage(files, fields, text)}
        />
    );
}
