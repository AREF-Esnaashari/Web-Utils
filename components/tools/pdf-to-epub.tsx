"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToEpub } from "@/lib/tools/pdf";

export function PdfToEpubPage() {
    return (
        <FileTool
            name="PDF To EPUB"
            description="PDF To EPUB edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfToEpub(files, fields, text)}
        />
    );
}
