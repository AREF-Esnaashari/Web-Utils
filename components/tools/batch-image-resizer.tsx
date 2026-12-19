"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageResizer } from "@/lib/tools/image";

export function BatchImageResizerPage() {
    return (
        <FileTool
            name="Batch Image Resizer"
            description="Batch Image Resizer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageResizer(files, fields, text)}
        />
    );
}
