"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfAccessibilityChecker } from "@/lib/tools/pdf";

export function PdfAccessibilityCheckerPage() {
    return (
        <FileTool
            name="PDF Accessibility Checker"
            description="PDF Accessibility Checker edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfAccessibilityChecker(files, fields, text)}
        />
    );
}
