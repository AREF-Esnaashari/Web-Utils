"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { spriteSheetGenerator } from "@/lib/tools/image";

export function SpriteSheetGeneratorPage() {
    return (
        <FileTool
            name="Sprite Sheet Generator"
            description="Sprite Sheet Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => spriteSheetGenerator(files, fields, text)}
        />
    );
}
