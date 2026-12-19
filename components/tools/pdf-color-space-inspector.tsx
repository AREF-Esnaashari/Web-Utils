"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfColorSpaceInspector } from "@/lib/tools/pdf";

export function PdfColorSpaceInspectorPage() {
    return (
        <FileTool
            name="PDF Color Space Inspector"
            description="PDF Color Space Inspector edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfColorSpaceInspector(files, fields, text)}
        />
    );
}
