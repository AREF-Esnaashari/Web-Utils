"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfToWebp } from "@/lib/tools/pdf";

export function PdfToWebpPage() {
    return (
        <FileTool
            name="PDF To WEBP"
            description="PDF To WEBP edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfToWebp(files, fields, text)}
        />
    );
}
