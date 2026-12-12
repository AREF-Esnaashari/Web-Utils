"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { instagramStoryImage } from "@/lib/tools/image";

export function InstagramStoryImagePage() {
    return (
        <FileTool
            name="Instagram Story Image"
            description="Instagram Story Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => instagramStoryImage(files, fields, text)}
        />
    );
}
