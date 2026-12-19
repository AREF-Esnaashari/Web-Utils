"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { instagramPostImage } from "@/lib/tools/image";

export function InstagramPostImagePage() {
    return (
        <FileTool
            name="Instagram Post Image"
            description="Instagram Post Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => instagramPostImage(files, fields, text)}
        />
    );
}
