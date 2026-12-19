"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageCompressor } from "@/lib/tools/image";

export function ImageCompressorPage() {
    return (
        <FileTool
            name="Image Compressor"
            description="Image Compressor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageCompressor(files, fields, text)}
        />
    );
}
