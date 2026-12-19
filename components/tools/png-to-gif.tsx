"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pngToGif } from "@/lib/tools/image";

export function PngToGifPage() {
    return (
        <FileTool
            name="PNG To GIF"
            description="PNG To GIF edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pngToGif(files, fields, text)}
        />
    );
}
