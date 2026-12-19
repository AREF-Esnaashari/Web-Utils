"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfTableExtractor } from "@/lib/tools/pdf";

export function PdfTableExtractorPage() {
    return (
        <FileTool
            name="PDF Table Extractor"
            description="PDF Table Extractor edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => pdfTableExtractor(files, fields, text)}
        />
    );
}
