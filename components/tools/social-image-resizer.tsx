"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { socialImageResizer } from "@/lib/tools/image";

export function SocialImageResizerPage() {
    return (
        <FileTool
            name="Social Image Resizer"
            description="Social Image Resizer builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => socialImageResizer(files, fields, text)}
        />
    );
}
