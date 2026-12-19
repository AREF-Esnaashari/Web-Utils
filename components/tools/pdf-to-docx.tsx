"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToDocx } from "@/lib/tools/pdf";

export function PdfToDocxPage() {
    return (
        <FileTool
            name="PDF To DOCX"
            description="PDF To DOCX edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToDocx(files, fields, text)}
        />
    );
}
