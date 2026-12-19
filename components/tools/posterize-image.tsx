"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { posterizeImage } from "@/lib/tools/image";

export function PosterizeImagePage() {
    return (
        <FileTool
            name="Posterize Image"
            description="Posterize Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => posterizeImage(files, fields, text)}
        />
    );
}
