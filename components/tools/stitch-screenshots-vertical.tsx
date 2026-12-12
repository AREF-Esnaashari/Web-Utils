"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { stitchScreenshotsVertical } from "@/lib/tools/image";

export function StitchScreenshotsVerticalPage() {
    return (
        <FileTool
            name="Stitch Screenshots Vertical"
            description="Stitch Screenshots Vertical edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => stitchScreenshotsVertical(files, fields, text)}
        />
    );
}
