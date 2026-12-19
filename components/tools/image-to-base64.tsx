"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageToBase64 } from "@/lib/tools/image";

export function ImageToBase64Page() {
    return (
        <FileTool
            name="Image To BASE64"
            description="Image To BASE64 edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageToBase64(files, fields, text)}
        />
    );
}
