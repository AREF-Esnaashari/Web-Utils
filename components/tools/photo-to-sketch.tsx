"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { photoToSketch } from "@/lib/tools/image";

export function PhotoToSketchPage() {
    return (
        <FileTool
            name="Photo To Sketch"
            description="Photo To Sketch edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => photoToSketch(files, fields, text)}
        />
    );
}
