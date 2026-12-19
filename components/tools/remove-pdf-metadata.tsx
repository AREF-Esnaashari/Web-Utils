"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { removePdfMetadata } from "@/lib/tools/pdf";

export function RemovePdfMetadataPage() {
    return (
        <FileTool
            name="Remove PDF Metadata"
            description="Remove PDF Metadata edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => removePdfMetadata(files, fields, text)}
        />
    );
}
