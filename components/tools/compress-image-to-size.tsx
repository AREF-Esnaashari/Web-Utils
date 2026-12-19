"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { compressImageToSize } from "@/lib/tools/image";

export function CompressImageToSizePage() {
    return (
        <FileTool
            name="Compress Image To Size"
            description="Compress Image To Size edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => compressImageToSize(files, fields, text)}
        />
    );
}
