"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfPageCounter } from "@/lib/tools/pdf";

export function PdfPageCounterPage() {
    return (
        <FileTool
            name="PDF Page Counter"
            description="PDF Page Counter edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfPageCounter(files, fields, text)}
        />
    );
}
