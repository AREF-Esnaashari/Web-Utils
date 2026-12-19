"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfWordCounter } from "@/lib/tools/pdf";

export function PdfWordCounterPage() {
    return (
        <FileTool
            name="PDF Word Counter"
            description="PDF Word Counter edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfWordCounter(files, fields, text)}
        />
    );
}
