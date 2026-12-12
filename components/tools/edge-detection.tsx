"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { edgeDetection } from "@/lib/tools/image";

export function EdgeDetectionPage() {
    return (
        <FileTool
            name="Edge Detection"
            description="Edge Detection edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => edgeDetection(files, fields, text)}
        />
    );
}
