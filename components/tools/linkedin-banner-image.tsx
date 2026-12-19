"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { linkedinBannerImage } from "@/lib/tools/image";

export function LinkedinBannerImagePage() {
    return (
        <FileTool
            name="Linkedin Banner Image"
            description="Linkedin Banner Image builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => linkedinBannerImage(files, fields, text)}
        />
    );
}
