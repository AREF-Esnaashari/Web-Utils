"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { avifToJpg } from "@/lib/tools/image";

export function AvifToJpgPage() {
    return (
        <FileTool
            name="AVIF To JPG"
            description="AVIF To JPG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => avifToJpg(files, fields, text)}
        />
    );
}
