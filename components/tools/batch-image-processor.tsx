"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageProcessor } from "@/lib/tools/files";

export function BatchImageProcessorPage() {
    return (
        <FileTool
            name="Batch Image Processor"
            description="Batch Image Processor inspects or converts files in this browser."
            accept="*/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageProcessor(files, fields, text)}
        />
    );
}
