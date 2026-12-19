"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfVersionChecker } from "@/lib/tools/pdf";

export function PdfVersionCheckerPage() {
    return (
        <FileTool
            name="PDF Version Checker"
            description="PDF Version Checker edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfVersionChecker(files, fields, text)}
        />
    );
}
