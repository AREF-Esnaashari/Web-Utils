"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageWatermark } from "@/lib/tools/image";

export function ImageWatermarkPage() {
    return (
        <FileTool
            name="Image Watermark"
            description="Image Watermark edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageWatermark(files, fields, text)}
        />
    );
}
