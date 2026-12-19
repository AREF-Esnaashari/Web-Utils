"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pptxToPdf } from "@/lib/tools/pdf";

export function PptxToPdfPage() {
    return (
        <FileTool
            name="PPTX To PDF"
            description="PPTX To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pptxToPdf(files, fields, text)}
        />
    );
}
