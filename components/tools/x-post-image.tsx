"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { xPostImage } from "@/lib/tools/image";

export function XPostImagePage() {
    return (
        <FileTool
            name="X Post Image"
            description="X Post Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => xPostImage(files, fields, text)}
        />
    );
}
