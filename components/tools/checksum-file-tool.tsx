"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { checksumFileTool } from "@/lib/tools/files";

export function ChecksumFileToolPage() {
    return (
        <FileTool
            name="Checksum File Tool"
            description="Checksum File Tool inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => checksumFileTool(files, fields, text)}
        />
    );
}
