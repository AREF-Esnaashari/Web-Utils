"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addTextToGif } from "@/lib/tools/image";

export function AddTextToGifPage() {
    return (
        <FileTool
            name="Add Text To GIF"
            description="Add Text To GIF edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => addTextToGif(files, fields, text)}
        />
    );
}
