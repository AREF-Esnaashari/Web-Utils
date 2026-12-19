"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { splitPdfBySize } from "@/lib/tools/pdf";

export function SplitPdfBySizePage() {
    return (
        <FileTool
            name="Split PDF By Size"
            description="Split PDF By Size edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => splitPdfBySize(files, fields, text)}
        />
    );
}
