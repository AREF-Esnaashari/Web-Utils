"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { socialImageSizeGuide } from "@/lib/tools/image";

export function SocialImageSizeGuidePage() {
    return (
        <FileTool
            name="Social Image Size Guide"
            description="Social Image Size Guide builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => socialImageSizeGuide(files, fields, text)}
        />
    );
}
