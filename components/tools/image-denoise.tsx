"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageDenoise } from "@/lib/tools/image";

export function ImageDenoisePage() {
    return (
        <FileTool
            name="Image Denoise"
            description="Image Denoise edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageDenoise(files, fields, text)}
        />
    );
}
