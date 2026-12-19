"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { photoCollageMaker } from "@/lib/tools/image";

export function PhotoCollageMakerPage() {
    return (
        <FileTool
            name="Photo Collage Maker"
            description="Photo Collage Maker edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => photoCollageMaker(files, fields, text)}
        />
    );
}
