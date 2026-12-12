"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageViewer } from "@/lib/tools/image";

export function ImageViewerPage() {
    return (
        <FileTool
            name="Image Viewer"
            description="Image Viewer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageViewer(files, fields, text)}
        />
    );
}
