"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { blurImage } from "@/lib/tools/image";

export function BlurImagePage() {
    return (
        <FileTool
            name="Blur Image"
            description="Blur Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => blurImage(files, fields, text)}
        />
    );
}
