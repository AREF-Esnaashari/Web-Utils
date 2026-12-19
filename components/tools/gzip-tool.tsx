"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { gzipTool } from "@/lib/tools/files";

export function GzipToolPage() {
    return (
        <FileTool
            name="GZIP Tool"
            description="GZIP Tool inspects or converts files in this browser."
            accept=".zip,application/zip,*/*"
            multiple={false}
            runTool={(files, fields, text) => gzipTool(files, fields, text)}
        />
    );
}
