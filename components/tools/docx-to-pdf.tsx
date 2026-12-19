"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { docxToPdf } from "@/lib/tools/pdf";

export function DocxToPdfPage() {
    return (
        <FileTool
            name="DOCX To PDF"
            description="DOCX To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => docxToPdf(files, fields, text)}
        />
    );
}
