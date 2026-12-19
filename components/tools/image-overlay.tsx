"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageOverlay } from "@/lib/tools/image";

export function ImageOverlayPage() {
    return (
        <FileTool
            name="Image Overlay"
            description="Image Overlay edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageOverlay(files, fields, text)}
        />
    );
}
