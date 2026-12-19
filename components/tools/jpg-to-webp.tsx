"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jpgToWebp } from "@/lib/tools/image";

export function JpgToWebpPage() {
    return (
        <FileTool
            name="JPG To WEBP"
            description="JPG To WEBP edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => jpgToWebp(files, fields, text)}
        />
    );
}
