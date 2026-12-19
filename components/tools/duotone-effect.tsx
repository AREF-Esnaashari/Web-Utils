"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { duotoneEffect } from "@/lib/tools/image";

export function DuotoneEffectPage() {
    return (
        <FileTool
            name="Duotone Effect"
            description="Duotone Effect edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => duotoneEffect(files, fields, text)}
        />
    );
}
