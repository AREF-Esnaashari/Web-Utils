"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { gifToJpg } from "@/lib/tools/image";

export function GifToJpgPage() {
    return (
        <FileTool
            name="GIF To JPG"
            description="GIF To JPG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => gifToJpg(files, fields, text)}
        />
    );
}
