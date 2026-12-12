"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { duplicatePdfPages } from "@/lib/tools/pdf";

export function DuplicatePdfPagesPage() {
    return (
        <FileTool
            name="Duplicate PDF Pages"
            description="Duplicate PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => duplicatePdfPages(files, fields, text)}
        />
    );
}
