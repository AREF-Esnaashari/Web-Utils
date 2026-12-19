"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { webpToJpg } from "@/lib/tools/image";

export function WebpToJpgPage() {
    return (
        <FileTool
            name="WEBP To JPG"
            description="WEBP To JPG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => webpToJpg(files, fields, text)}
        />
    );
}
