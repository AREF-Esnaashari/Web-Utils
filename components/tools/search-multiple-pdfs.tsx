"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { searchMultiplePdfs } from "@/lib/tools/pdf";

export function SearchMultiplePdfsPage() {
    return (
        <FileTool
            name="Search Multiple Pdfs"
            description="Search Multiple Pdfs edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => searchMultiplePdfs(files, fields, text)}
        />
    );
}
