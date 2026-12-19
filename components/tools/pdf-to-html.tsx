"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToHtml } from "@/lib/tools/pdf";

export function PdfToHtmlPage() {
    return (
        <FileTool
            name="PDF To HTML"
            description="PDF To HTML edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToHtml(files, fields, text)}
        />
    );
}
