"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { base64ToImage } from "@/lib/tools/image";

export function Base64ToImagePage() {
    return (
        <FileTool
            name="BASE64 To Image"
            description="BASE64 To Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => base64ToImage(files, fields, text)}
        />
    );
}
