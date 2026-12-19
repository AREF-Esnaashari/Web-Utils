"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageMetadataViewer } from "@/lib/tools/image";

export function ImageMetadataViewerPage() {
    return (
        <FileTool
            name="Image Metadata Viewer"
            description="Image Metadata Viewer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageMetadataViewer(files, fields, text)}
        />
    );
}
