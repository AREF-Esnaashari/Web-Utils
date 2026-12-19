"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { compressPdf } from "@/lib/tools/pdf";

export function CompressPdfPage() {
    return (
        <FileTool
            name="Compress PDF"
            description="Compress PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => compressPdf(files, fields, text)}
        />
    );
}
