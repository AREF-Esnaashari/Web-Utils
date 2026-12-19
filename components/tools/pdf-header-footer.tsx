"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfHeaderFooter } from "@/lib/tools/pdf";

export function PdfHeaderFooterPage() {
    return (
        <FileTool
            name="PDF Header Footer"
            description="PDF Header Footer edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfHeaderFooter(files, fields, text)}
        />
    );
}
