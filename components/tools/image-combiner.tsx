"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageCombiner } from "@/lib/tools/image";

export function ImageCombinerPage() {
    return (
        <FileTool
            name="Image Combiner"
            description="Image Combiner edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => imageCombiner(files, fields, text)}
        />
    );
}
