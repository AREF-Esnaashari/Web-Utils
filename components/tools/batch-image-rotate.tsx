"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageRotate } from "@/lib/tools/image";

export function BatchImageRotatePage() {
    return (
        <FileTool
            name="Batch Image Rotate"
            description="Batch Image Rotate edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageRotate(files, fields, text)}
        />
    );
}
