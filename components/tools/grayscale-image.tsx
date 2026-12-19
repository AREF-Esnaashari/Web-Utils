"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { grayscaleImage } from "@/lib/tools/image";

export function GrayscaleImagePage() {
    return (
        <FileTool
            name="Grayscale Image"
            description="Grayscale Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => grayscaleImage(files, fields, text)}
        />
    );
}
