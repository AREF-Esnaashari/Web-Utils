"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { reversePdfPages } from "@/lib/tools/pdf";

export function ReversePdfPagesPage() {
    return (
        <FileTool
            name="Reverse PDF Pages"
            description="Reverse PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => reversePdfPages(files, fields, text)}
        />
    );
}
