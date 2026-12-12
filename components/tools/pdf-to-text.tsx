"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfToText } from "@/lib/tools/pdf";

export function PdfToTextPage() {
    return (
        <FileTool
            name="PDF To Text"
            description="PDF To Text edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfToText(files, fields, text)}
        />
    );
}
