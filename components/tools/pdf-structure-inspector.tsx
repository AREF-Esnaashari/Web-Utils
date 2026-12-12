"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfStructureInspector } from "@/lib/tools/pdf";

export function PdfStructureInspectorPage() {
    return (
        <FileTool
            name="PDF Structure Inspector"
            description="PDF Structure Inspector edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfStructureInspector(files, fields, text)}
        />
    );
}
