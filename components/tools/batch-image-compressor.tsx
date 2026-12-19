"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageCompressor } from "@/lib/tools/image";

export function BatchImageCompressorPage() {
    return (
        <FileTool
            name="Batch Image Compressor"
            description="Batch Image Compressor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageCompressor(files, fields, text)}
        />
    );
}
