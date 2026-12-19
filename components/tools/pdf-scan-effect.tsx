"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfScanEffect } from "@/lib/tools/pdf";

export function PdfScanEffectPage() {
    return (
        <FileTool
            name="PDF Scan Effect"
            description="PDF Scan Effect edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfScanEffect(files, fields, text)}
        />
    );
}
