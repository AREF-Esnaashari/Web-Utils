"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageToAscii } from "@/lib/tools/image";

export function ImageToAsciiPage() {
    return (
        <FileTool
            name="Image To ASCII"
            description="Image To ASCII edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageToAscii(files, fields, text)}
        />
    );
}
