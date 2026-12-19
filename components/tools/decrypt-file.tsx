"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { decryptFile } from "@/lib/tools/security";

export function DecryptFilePage() {
    return (
        <FileTool
            name="Decrypt File"
            description="Decrypt File hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => decryptFile(files, fields, text)}
        />
    );
}
