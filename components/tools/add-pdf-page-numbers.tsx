"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addPdfPageNumbers } from "@/lib/tools/pdf";

export function AddPdfPageNumbersPage() {
    return (
        <FileTool
            name="Add PDF Page Numbers"
            description="Add PDF Page Numbers edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => addPdfPageNumbers(files, fields, text)}
        />
    );
}
