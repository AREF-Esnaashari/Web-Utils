"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { comparePdfs } from "@/lib/tools/pdf";

export function ComparePdfsPage() {
    return (
        <FileTool
            name="Compare Pdfs"
            description="Compare Pdfs edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => comparePdfs(files, fields, text)}
        />
    );
}
