"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { encryptedZipCreator } from "@/lib/tools/files";

export function EncryptedZipCreatorPage() {
    return (
        <FileTool
            name="Encrypted Zip Creator"
            description="Encrypted Zip Creator inspects or converts files in this browser."
            accept=".zip,application/zip,*/*"
            multiple={false}
            runTool={(files, fields, text) => encryptedZipCreator(files, fields, text)}
        />
    );
}
