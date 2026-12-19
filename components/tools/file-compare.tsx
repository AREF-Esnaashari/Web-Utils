"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fileCompare } from "@/lib/tools/files";

export function FileComparePage() {
    return (
        <FileTool
            name="File Compare"
            description="File Compare inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => fileCompare(files, fields, text)}
        />
    );
}
