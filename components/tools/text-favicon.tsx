"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { textFavicon } from "@/lib/tools/image";

export function TextFaviconPage() {
    return (
        <FileTool
            name="Text Favicon"
            description="Text Favicon edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => textFavicon(files, fields, text)}
        />
    );
}
