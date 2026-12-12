"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfToCsv } from "@/lib/tools/pdf";

export function PdfToCsvPage() {
    return (
        <FileTool
            name="PDF To CSV"
            description="PDF To CSV edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToCsv(files, fields, text)}
        />
    );
}
