"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pixelArtEffect } from "@/lib/tools/image";

export function PixelArtEffectPage() {
    return (
        <FileTool
            name="Pixel Art Effect"
            description="Pixel Art Effect edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pixelArtEffect(files, fields, text)}
        />
    );
}
