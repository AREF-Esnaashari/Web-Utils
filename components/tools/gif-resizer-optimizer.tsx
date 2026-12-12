"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { gifResizerOptimizer } from "@/lib/tools/image";

export function GifResizerOptimizerPage() {
    return (
        <FileTool
            name="GIF Resizer Optimizer"
            description="GIF Resizer Optimizer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => gifResizerOptimizer(files, fields, text)}
        />
    );
}
