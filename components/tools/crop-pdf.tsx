"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { cropPdf } from "@/lib/tools/pdf";

export function CropPdfPage() {
    return (
        <FileTool
            name="Crop PDF"
            description="Crop PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => cropPdf(files, fields, text)}
        />
    );
}
