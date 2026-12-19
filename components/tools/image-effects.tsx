"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageEffects } from "@/lib/tools/image";

export function ImageEffectsPage() {
    return (
        <FileTool
            name="Image Effects"
            description="Image Effects edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageEffects(files, fields, text)}
        />
    );
}
