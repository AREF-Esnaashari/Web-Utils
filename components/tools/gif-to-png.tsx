"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { gifToPng } from "@/lib/tools/image";

export function GifToPngPage() {
    return (
        <FileTool
            name="GIF To PNG"
            description="GIF To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => gifToPng(files, fields, text)}
        />
    );
}
