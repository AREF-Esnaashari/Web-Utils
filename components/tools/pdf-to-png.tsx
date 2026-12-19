"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToPng } from "@/lib/tools/pdf";

export function PdfToPngPage() {
    return (
        <FileTool
            name="PDF To PNG"
            description="PDF To PNG edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToPng(files, fields, text)}
        />
    );
}
