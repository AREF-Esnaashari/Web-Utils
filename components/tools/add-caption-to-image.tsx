"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addCaptionToImage } from "@/lib/tools/image";

export function AddCaptionToImagePage() {
    return (
        <FileTool
            name="Add Caption To Image"
            description="Add Caption To Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => addCaptionToImage(files, fields, text)}
        />
    );
}
