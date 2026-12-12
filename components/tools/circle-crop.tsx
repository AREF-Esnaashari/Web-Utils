"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { circleCrop } from "@/lib/tools/image";

export function CircleCropPage() {
    return (
        <FileTool
            name="Circle Crop"
            description="Circle Crop edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => circleCrop(files, fields, text)}
        />
    );
}
