"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pngToWebp } from "@/lib/tools/image";

export function PngToWebpPage() {
    return (
        <FileTool
            name="PNG To WEBP"
            description="PNG To WEBP edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pngToWebp(files, fields, text)}
        />
    );
}
