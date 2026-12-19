"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfLetterheadOverlay } from "@/lib/tools/pdf";

export function PdfLetterheadOverlayPage() {
    return (
        <FileTool
            name="PDF Letterhead Overlay"
            description="PDF Letterhead Overlay edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"text","label":"Text","type":"text","placeholder":"CONFIDENTIAL"}]}
            runTool={(files, fields, text) => pdfLetterheadOverlay(files, fields, text)}
        />
    );
}
