"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfFontInspector } from "@/lib/tools/pdf";

export function PdfFontInspectorPage() {
    return (
        <FileTool
            name="PDF Font Inspector"
            description="PDF Font Inspector edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfFontInspector(files, fields, text)}
        />
    );
}
