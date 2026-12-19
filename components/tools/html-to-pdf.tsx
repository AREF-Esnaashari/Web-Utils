"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { htmlToPdf } from "@/lib/tools/pdf";

export function HtmlToPdfPage() {
    return (
        <FileTool
            name="HTML To PDF"
            description="HTML To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => htmlToPdf(files, fields, text)}
        />
    );
}
