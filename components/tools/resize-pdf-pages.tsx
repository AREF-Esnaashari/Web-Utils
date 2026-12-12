"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { resizePdfPages } from "@/lib/tools/pdf";

export function ResizePdfPagesPage() {
    return (
        <FileTool
            name="Resize PDF Pages"
            description="Resize PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => resizePdfPages(files, fields, text)}
        />
    );
}
