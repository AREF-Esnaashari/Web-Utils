"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { webpToPng } from "@/lib/tools/image";

export function WebpToPngPage() {
    return (
        <FileTool
            name="WEBP To PNG"
            description="WEBP To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => webpToPng(files, fields, text)}
        />
    );
}
