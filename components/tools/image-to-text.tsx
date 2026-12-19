"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageToText } from "@/lib/tools/image";

export function ImageToTextPage() {
    return (
        <FileTool
            name="Image To Text"
            description="Image To Text edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageToText(files, fields, text)}
        />
    );
}
