"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { splitImageInHalf } from "@/lib/tools/image";

export function SplitImageInHalfPage() {
    return (
        <FileTool
            name="Split Image In Half"
            description="Split Image In Half edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => splitImageInHalf(files, fields, text)}
        />
    );
}
