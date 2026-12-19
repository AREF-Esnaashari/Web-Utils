"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { redactPdf } from "@/lib/tools/pdf";

export function RedactPdfPage() {
    return (
        <FileTool
            name="Redact PDF"
            description="Redact PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => redactPdf(files, fields, text)}
        />
    );
}
