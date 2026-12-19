"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { memeGenerator } from "@/lib/tools/image";

export function MemeGeneratorPage() {
    return (
        <FileTool
            name="Meme Generator"
            description="Meme Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => memeGenerator(files, fields, text)}
        />
    );
}
