"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageDpiChanger } from "@/lib/tools/image";

export function ImageDpiChangerPage() {
    return (
        <FileTool
            name="Image DPI Changer"
            description="Image DPI Changer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageDpiChanger(files, fields, text)}
        />
    );
}
