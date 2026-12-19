"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fileChecksum } from "@/lib/tools/security";

export function FileChecksumPage() {
    return (
        <FileTool
            name="File Checksum"
            description="File Checksum hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => fileChecksum(files, fields, text)}
        />
    );
}
