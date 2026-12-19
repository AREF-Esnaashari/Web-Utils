"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfDateStamp } from "@/lib/tools/pdf";

export function PdfDateStampPage() {
    return (
        <FileTool
            name="PDF Date Stamp"
            description="PDF Date Stamp edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"text","label":"Text","type":"text","placeholder":"CONFIDENTIAL"}]}
            runTool={(files, fields, text) => pdfDateStamp(files, fields, text)}
        />
    );
}
