"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { resizePdfToA4 } from "@/lib/tools/pdf";

export function ResizePdfToA4Page() {
    return (
        <FileTool
            name="Resize PDF To A4"
            description="Resize PDF To A4 edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => resizePdfToA4(files, fields, text)}
        />
    );
}
