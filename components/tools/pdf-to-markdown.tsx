"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfToMarkdown } from "@/lib/tools/pdf";

export function PdfToMarkdownPage() {
    return (
        <FileTool
            name="PDF To Markdown"
            description="PDF To Markdown edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pdfToMarkdown(files, fields, text)}
        />
    );
}
