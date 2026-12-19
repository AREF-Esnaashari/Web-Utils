"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchImageConverter } from "@/lib/tools/image";

export function BatchImageConverterPage() {
    return (
        <FileTool
            name="Batch Image Converter"
            description="Batch Image Converter edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchImageConverter(files, fields, text)}
        />
    );
}
