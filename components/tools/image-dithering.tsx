"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageDithering } from "@/lib/tools/image";

export function ImageDitheringPage() {
    return (
        <FileTool
            name="Image Dithering"
            description="Image Dithering edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageDithering(files, fields, text)}
        />
    );
}
