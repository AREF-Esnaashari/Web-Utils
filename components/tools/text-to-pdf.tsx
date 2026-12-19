"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { textToPdf } from "@/lib/tools/pdf";

export function TextToPdfPage() {
    return (
        <FileTool
            name="Text To PDF"
            description="Text To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => textToPdf(files, fields, text)}
        />
    );
}
