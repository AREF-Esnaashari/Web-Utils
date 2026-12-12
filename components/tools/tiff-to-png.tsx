"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { tiffToPng } from "@/lib/tools/image";

export function TiffToPngPage() {
    return (
        <FileTool
            name="TIFF To PNG"
            description="TIFF To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => tiffToPng(files, fields, text)}
        />
    );
}
