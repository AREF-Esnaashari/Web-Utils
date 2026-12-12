"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfPageDimensions } from "@/lib/tools/pdf";

export function PdfPageDimensionsPage() {
    return (
        <FileTool
            name="PDF Page Dimensions"
            description="PDF Page Dimensions edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfPageDimensions(files, fields, text)}
        />
    );
}
