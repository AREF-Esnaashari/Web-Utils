"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfSizeAnalyzer } from "@/lib/tools/pdf";

export function PdfSizeAnalyzerPage() {
    return (
        <FileTool
            name="PDF Size Analyzer"
            description="PDF Size Analyzer edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfSizeAnalyzer(files, fields, text)}
        />
    );
}
