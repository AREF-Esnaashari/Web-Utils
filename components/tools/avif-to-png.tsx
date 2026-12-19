"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { avifToPng } from "@/lib/tools/image";

export function AvifToPngPage() {
    return (
        <FileTool
            name="AVIF To PNG"
            description="AVIF To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => avifToPng(files, fields, text)}
        />
    );
}
