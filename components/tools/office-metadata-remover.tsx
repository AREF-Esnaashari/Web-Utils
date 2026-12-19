"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { officeMetadataRemover } from "@/lib/tools/security";

export function OfficeMetadataRemoverPage() {
    return (
        <FileTool
            name="Office Metadata Remover"
            description="Office Metadata Remover hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => officeMetadataRemover(files, fields, text)}
        />
    );
}
