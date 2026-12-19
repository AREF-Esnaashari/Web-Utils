"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { insertBlankPdfPages } from "@/lib/tools/pdf";

export function InsertBlankPdfPagesPage() {
    return (
        <FileTool
            name="Insert Blank PDF Pages"
            description="Insert Blank PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => insertBlankPdfPages(files, fields, text)}
        />
    );
}
