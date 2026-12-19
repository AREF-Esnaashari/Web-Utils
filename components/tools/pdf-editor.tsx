"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfEditor } from "@/lib/tools/pdf";

export function PdfEditorPage() {
    return (
        <FileTool
            name="PDF Editor"
            description="PDF Editor edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfEditor(files, fields, text)}
        />
    );
}
