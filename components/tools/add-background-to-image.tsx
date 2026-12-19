"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addBackgroundToImage } from "@/lib/tools/image";

export function AddBackgroundToImagePage() {
    return (
        <FileTool
            name="Add Background To Image"
            description="Add Background To Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => addBackgroundToImage(files, fields, text)}
        />
    );
}
