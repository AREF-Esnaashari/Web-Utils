"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { compressPdfToSize } from "@/lib/tools/pdf";

export function CompressPdfToSizePage() {
    return (
        <FileTool
            name="Compress PDF To Size"
            description="Compress PDF To Size edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => compressPdfToSize(files, fields, text)}
        />
    );
}
