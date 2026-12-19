"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { reorderPdfPages } from "@/lib/tools/pdf";

export function ReorderPdfPagesPage() {
    return (
        <FileTool
            name="Reorder PDF Pages"
            description="Reorder PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => reorderPdfPages(files, fields, text)}
        />
    );
}
