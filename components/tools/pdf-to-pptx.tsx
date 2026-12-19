"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToPptx } from "@/lib/tools/pdf";

export function PdfToPptxPage() {
    return (
        <FileTool
            name="PDF To PPTX"
            description="PDF To PPTX edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfToPptx(files, fields, text)}
        />
    );
}
