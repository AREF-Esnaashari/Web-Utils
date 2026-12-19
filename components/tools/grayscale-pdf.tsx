"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { grayscalePdf } from "@/lib/tools/pdf";

export function GrayscalePdfPage() {
    return (
        <FileTool
            name="Grayscale PDF"
            description="Grayscale PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => grayscalePdf(files, fields, text)}
        />
    );
}
