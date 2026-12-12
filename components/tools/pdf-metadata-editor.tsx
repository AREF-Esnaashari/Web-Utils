"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { pdfMetadataEditor } from "@/lib/tools/pdf";

export function PdfMetadataEditorPage() {
    return (
        <FileTool
            name="PDF Metadata Editor"
            description="PDF Metadata Editor edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfMetadataEditor(files, fields, text)}
        />
    );
}
