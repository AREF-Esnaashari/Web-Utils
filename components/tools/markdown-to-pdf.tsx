"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { markdownToPdf } from "@/lib/tools/pdf";

export function MarkdownToPdfPage() {
    return (
        <FileTool
            name="Markdown To PDF"
            description="Markdown To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => markdownToPdf(files, fields, text)}
        />
    );
}
