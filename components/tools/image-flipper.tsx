"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageFlipper } from "@/lib/tools/image";

export function ImageFlipperPage() {
    return (
        <FileTool
            name="Image Flipper"
            description="Image Flipper edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageFlipper(files, fields, text)}
        />
    );
}
