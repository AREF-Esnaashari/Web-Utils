"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pngToIco } from "@/lib/tools/image";

export function PngToIcoPage() {
    return (
        <FileTool
            name="PNG To ICO"
            description="PNG To ICO edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pngToIco(files, fields, text)}
        />
    );
}
