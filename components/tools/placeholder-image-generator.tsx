"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { placeholderImageGenerator } from "@/lib/tools/image";

export function PlaceholderImageGeneratorPage() {
    return (
        <FileTool
            name="Placeholder Image Generator"
            description="Placeholder Image Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => placeholderImageGenerator(files, fields, text)}
        />
    );
}
