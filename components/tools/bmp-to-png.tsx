"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { bmpToPng } from "@/lib/tools/image";

export function BmpToPngPage() {
    return (
        <FileTool
            name="BMP To PNG"
            description="BMP To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => bmpToPng(files, fields, text)}
        />
    );
}
