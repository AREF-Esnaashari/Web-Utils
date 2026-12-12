"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { batchFileRename } from "@/lib/tools/files";

export function BatchFileRenamePage() {
    return (
        <FileTool
            name="Batch File Rename"
            description="Batch File Rename inspects or converts files in this browser."
            accept="*/*"
            multiple={true}
            runTool={(files, fields, text) => batchFileRename(files, fields, text)}
        />
    );
}
