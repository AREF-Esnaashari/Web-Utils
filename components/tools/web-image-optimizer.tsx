"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { webImageOptimizer } from "@/lib/tools/image";

export function WebImageOptimizerPage() {
    return (
        <FileTool
            name="Web Image Optimizer"
            description="Web Image Optimizer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => webImageOptimizer(files, fields, text)}
        />
    );
}
