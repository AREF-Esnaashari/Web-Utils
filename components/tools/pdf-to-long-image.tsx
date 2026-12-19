"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToLongImage } from "@/lib/tools/pdf";

export function PdfToLongImagePage() {
    return (
        <FileTool
            name="PDF To Long Image"
            description="PDF To Long Image edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToLongImage(files, fields, text)}
        />
    );
}
