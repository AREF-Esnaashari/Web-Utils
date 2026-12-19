"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageCompare } from "@/lib/tools/image";

export function ImageComparePage() {
    return (
        <FileTool
            name="Image Compare"
            description="Image Compare edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageCompare(files, fields, text)}
        />
    );
}
