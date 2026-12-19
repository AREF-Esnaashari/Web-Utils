"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jpgToPng } from "@/lib/tools/image";

export function JpgToPngPage() {
    return (
        <FileTool
            name="JPG To PNG"
            description="JPG To PNG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => jpgToPng(files, fields, text)}
        />
    );
}
