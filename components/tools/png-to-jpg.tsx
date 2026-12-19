"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pngToJpg } from "@/lib/tools/image";

export function PngToJpgPage() {
    return (
        <FileTool
            name="PNG To JPG"
            description="PNG To JPG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pngToJpg(files, fields, text)}
        />
    );
}
