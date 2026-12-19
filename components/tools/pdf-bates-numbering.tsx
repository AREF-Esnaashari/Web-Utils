"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfBatesNumbering } from "@/lib/tools/pdf";

export function PdfBatesNumberingPage() {
    return (
        <FileTool
            name="PDF Bates Numbering"
            description="PDF Bates Numbering edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfBatesNumbering(files, fields, text)}
        />
    );
}
