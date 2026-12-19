"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { removeBlankPdfPages } from "@/lib/tools/pdf";

export function RemoveBlankPdfPagesPage() {
    return (
        <FileTool
            name="Remove Blank PDF Pages"
            description="Remove Blank PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => removeBlankPdfPages(files, fields, text)}
        />
    );
}
