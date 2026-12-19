"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { linkedinPostImage } from "@/lib/tools/image";

export function LinkedinPostImagePage() {
    return (
        <FileTool
            name="Linkedin Post Image"
            description="Linkedin Post Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => linkedinPostImage(files, fields, text)}
        />
    );
}
