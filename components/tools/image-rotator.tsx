"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageRotator } from "@/lib/tools/image";

export function ImageRotatorPage() {
    return (
        <FileTool
            name="Image Rotator"
            description="Image Rotator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageRotator(files, fields, text)}
        />
    );
}
