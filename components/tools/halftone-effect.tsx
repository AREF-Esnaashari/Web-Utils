"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { halftoneEffect } from "@/lib/tools/image";

export function HalftoneEffectPage() {
    return (
        <FileTool
            name="Halftone Effect"
            description="Halftone Effect edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => halftoneEffect(files, fields, text)}
        />
    );
}
