"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { xHeaderImage } from "@/lib/tools/image";

export function XHeaderImagePage() {
    return (
        <FileTool
            name="X Header Image"
            description="X Header Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => xHeaderImage(files, fields, text)}
        />
    );
}
