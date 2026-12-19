"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageHistogram } from "@/lib/tools/image";

export function ImageHistogramPage() {
    return (
        <FileTool
            name="Image Histogram"
            description="Image Histogram edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageHistogram(files, fields, text)}
        />
    );
}
