"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { socialImageMaker } from "@/lib/tools/image";

export function SocialImageMakerPage() {
    return (
        <FileTool
            name="Social Image Maker"
            description="Social Image Maker builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => socialImageMaker(files, fields, text)}
        />
    );
}
