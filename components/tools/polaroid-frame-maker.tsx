"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { polaroidFrameMaker } from "@/lib/tools/image";

export function PolaroidFrameMakerPage() {
    return (
        <FileTool
            name="Polaroid Frame Maker"
            description="Polaroid Frame Maker edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => polaroidFrameMaker(files, fields, text)}
        />
    );
}
