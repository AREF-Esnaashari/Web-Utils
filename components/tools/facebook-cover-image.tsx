"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { facebookCoverImage } from "@/lib/tools/image";

export function FacebookCoverImagePage() {
    return (
        <FileTool
            name="Facebook Cover Image"
            description="Facebook Cover Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => facebookCoverImage(files, fields, text)}
        />
    );
}
