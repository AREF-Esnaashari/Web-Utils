"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fileInspector } from "@/lib/tools/files";

export function FileInspectorPage() {
    return (
        <FileTool
            name="File Inspector"
            description="File Inspector inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => fileInspector(files, fields, text)}
        />
    );
}
