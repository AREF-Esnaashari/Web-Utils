"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { heicToPng } from "@/lib/tools/image";

export function HeicToPngPage() {
    return (
        <FileTool
            name="HEIC To PNG"
            description="HEIC To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => heicToPng(files, fields, text)}
        />
    );
}
