"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { interleavePdfScans } from "@/lib/tools/pdf";

export function InterleavePdfScansPage() {
    return (
        <FileTool
            name="Interleave PDF Scans"
            description="Interleave PDF Scans edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={true}
            runTool={(files, fields, text) => interleavePdfScans(files, fields, text)}
        />
    );
}
