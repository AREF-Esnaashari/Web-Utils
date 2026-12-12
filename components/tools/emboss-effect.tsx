"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { embossEffect } from "@/lib/tools/image";

export function EmbossEffectPage() {
    return (
        <FileTool
            name="Emboss Effect"
            description="Emboss Effect edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => embossEffect(files, fields, text)}
        />
    );
}
