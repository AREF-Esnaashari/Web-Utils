"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageBorderFrame } from "@/lib/tools/image";

export function ImageBorderFramePage() {
    return (
        <FileTool
            name="Image Border Frame"
            description="Image Border Frame edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageBorderFrame(files, fields, text)}
        />
    );
}
