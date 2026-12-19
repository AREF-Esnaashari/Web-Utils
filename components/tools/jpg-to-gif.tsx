"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jpgToGif } from "@/lib/tools/image";

export function JpgToGifPage() {
    return (
        <FileTool
            name="JPG To GIF"
            description="JPG To GIF edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => jpgToGif(files, fields, text)}
        />
    );
}
