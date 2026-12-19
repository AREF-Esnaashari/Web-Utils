"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addPdfMargins } from "@/lib/tools/pdf";

export function AddPdfMarginsPage() {
    return (
        <FileTool
            name="Add PDF Margins"
            description="Add PDF Margins edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => addPdfMargins(files, fields, text)}
        />
    );
}
