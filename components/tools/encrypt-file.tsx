"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { encryptFile } from "@/lib/tools/security";

export function EncryptFilePage() {
    return (
        <FileTool
            name="Encrypt File"
            description="Encrypt File hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => encryptFile(files, fields, text)}
        />
    );
}
