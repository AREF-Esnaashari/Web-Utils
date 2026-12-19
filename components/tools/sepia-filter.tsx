"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { sepiaFilter } from "@/lib/tools/image";

export function SepiaFilterPage() {
    return (
        <FileTool
            name="Sepia Filter"
            description="Sepia Filter edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => sepiaFilter(files, fields, text)}
        />
    );
}
