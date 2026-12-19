"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { vignetteEffect } from "@/lib/tools/image";

export function VignetteEffectPage() {
    return (
        <FileTool
            name="Vignette Effect"
            description="Vignette Effect edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => vignetteEffect(files, fields, text)}
        />
    );
}
