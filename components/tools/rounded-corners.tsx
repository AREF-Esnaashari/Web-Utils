"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { roundedCorners } from "@/lib/tools/image";

export function RoundedCornersPage() {
    return (
        <FileTool
            name="Rounded Corners"
            description="Rounded Corners edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => roundedCorners(files, fields, text)}
        />
    );
}
