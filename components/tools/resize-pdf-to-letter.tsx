"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { resizePdfToLetter } from "@/lib/tools/pdf";

export function ResizePdfToLetterPage() {
    return (
        <FileTool
            name="Resize PDF To LETTER"
            description="Resize PDF To LETTER edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => resizePdfToLetter(files, fields, text)}
        />
    );
}
