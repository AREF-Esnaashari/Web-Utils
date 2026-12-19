"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToImages } from "@/lib/tools/pdf";

export function PdfToImagesPage() {
    return (
        <FileTool
            name="PDF To Images"
            description="PDF To Images edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToImages(files, fields, text)}
        />
    );
}
