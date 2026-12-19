"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { heicToPdf } from "@/lib/tools/pdf";

export function HeicToPdfPage() {
    return (
        <FileTool
            name="HEIC To PDF"
            description="HEIC To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => heicToPdf(files, fields, text)}
        />
    );
}
