"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addTextToImage } from "@/lib/tools/image";

export function AddTextToImagePage() {
    return (
        <FileTool
            name="Add Text To Image"
            description="Add Text To Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => addTextToImage(files, fields, text)}
        />
    );
}
