"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfBooklet } from "@/lib/tools/pdf";

export function PdfBookletPage() {
    return (
        <FileTool
            name="PDF Booklet"
            description="PDF Booklet edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfBooklet(files, fields, text)}
        />
    );
}
