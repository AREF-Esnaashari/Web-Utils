"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfFormFieldsInspector } from "@/lib/tools/pdf";

export function PdfFormFieldsInspectorPage() {
    return (
        <FileTool
            name="PDF Form Fields Inspector"
            description="PDF Form Fields Inspector edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfFormFieldsInspector(files, fields, text)}
        />
    );
}
