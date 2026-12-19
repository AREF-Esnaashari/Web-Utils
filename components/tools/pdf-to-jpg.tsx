"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToJpg } from "@/lib/tools/pdf";

export function PdfToJpgPage() {
    return (
        <FileTool
            name="PDF To JPG"
            description="PDF To JPG edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToJpg(files, fields, text)}
        />
    );
}
