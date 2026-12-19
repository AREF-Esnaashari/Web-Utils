"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { splitPdfSpreads } from "@/lib/tools/pdf";

export function SplitPdfSpreadsPage() {
    return (
        <FileTool
            name="Split PDF Spreads"
            description="Split PDF Spreads edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => splitPdfSpreads(files, fields, text)}
        />
    );
}
