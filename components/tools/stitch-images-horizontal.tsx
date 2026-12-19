"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { stitchImagesHorizontal } from "@/lib/tools/image";

export function StitchImagesHorizontalPage() {
    return (
        <FileTool
            name="Stitch Images Horizontal"
            description="Stitch Images Horizontal edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => stitchImagesHorizontal(files, fields, text)}
        />
    );
}
