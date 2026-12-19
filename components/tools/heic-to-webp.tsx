"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { heicToWebp } from "@/lib/tools/image";

export function HeicToWebpPage() {
    return (
        <FileTool
            name="HEIC To WEBP"
            description="HEIC To WEBP edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => heicToWebp(files, fields, text)}
        />
    );
}
