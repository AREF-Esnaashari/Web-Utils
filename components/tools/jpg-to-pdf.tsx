"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jpgToPdf } from "@/lib/tools/pdf";

export function JpgToPdfPage() {
    return (
        <FileTool
            name="JPG To PDF"
            description="JPG To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => jpgToPdf(files, fields, text)}
        />
    );
}
