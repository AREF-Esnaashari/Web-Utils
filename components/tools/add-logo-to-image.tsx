"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addLogoToImage } from "@/lib/tools/image";

export function AddLogoToImagePage() {
    return (
        <FileTool
            name="Add Logo To Image"
            description="Add Logo To Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => addLogoToImage(files, fields, text)}
        />
    );
}
