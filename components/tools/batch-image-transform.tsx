"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageTransform } from "@/lib/tools/image";

export function BatchImageTransformPage() {
    return (
        <FileTool
            name="Batch Image Transform"
            description="Batch Image Transform edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageTransform(files, fields, text)}
        />
    );
}
