"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pinterestPinImage } from "@/lib/tools/image";

export function PinterestPinImagePage() {
    return (
        <FileTool
            name="Pinterest Pin Image"
            description="Pinterest Pin Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => pinterestPinImage(files, fields, text)}
        />
    );
}
