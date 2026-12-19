"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pngToPdf } from "@/lib/tools/pdf";

export function PngToPdfPage() {
    return (
        <FileTool
            name="PNG To PDF"
            description="PNG To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => pngToPdf(files, fields, text)}
        />
    );
}
