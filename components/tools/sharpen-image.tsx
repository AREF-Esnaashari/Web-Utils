"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { sharpenImage } from "@/lib/tools/image";

export function SharpenImagePage() {
    return (
        <FileTool
            name="Sharpen Image"
            description="Sharpen Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => sharpenImage(files, fields, text)}
        />
    );
}
