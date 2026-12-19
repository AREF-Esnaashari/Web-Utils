"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfLinkExtractor } from "@/lib/tools/pdf";

export function PdfLinkExtractorPage() {
    return (
        <FileTool
            name="PDF Link Extractor"
            description="PDF Link Extractor edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => pdfLinkExtractor(files, fields, text)}
        />
    );
}
