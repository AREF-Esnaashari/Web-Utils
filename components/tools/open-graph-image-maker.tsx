"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { openGraphImageMaker } from "@/lib/tools/image";

export function OpenGraphImageMakerPage() {
    return (
        <FileTool
            name="Open Graph Image Maker"
            description="Open Graph Image Maker builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => openGraphImageMaker(files, fields, text)}
        />
    );
}
