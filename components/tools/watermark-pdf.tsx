"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { watermarkPdf } from "@/lib/tools/pdf";

export function WatermarkPdfPage() {
    return (
        <FileTool
            name="Watermark PDF"
            description="Watermark PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"text","label":"Text","type":"text","placeholder":"CONFIDENTIAL"}]}
            runTool={(files, fields, text) => watermarkPdf(files, fields, text)}
        />
    );
}
