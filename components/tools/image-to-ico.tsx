"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageToIco } from "@/lib/tools/image";

export function ImageToIcoPage() {
    return (
        <FileTool
            name="Image To ICO"
            description="Image To ICO edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageToIco(files, fields, text)}
        />
    );
}
