"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfNUp } from "@/lib/tools/pdf";

export function PdfNUpPage() {
    return (
        <FileTool
            name="PDF N Up"
            description="PDF N Up edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfNUp(files, fields, text)}
        />
    );
}
