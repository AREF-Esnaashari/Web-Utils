"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageResizer } from "@/lib/tools/image";

export function ImageResizerPage() {
    return (
        <FileTool
            name="Image Resizer"
            description="Image Resizer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageResizer(files, fields, text)}
        />
    );
}
