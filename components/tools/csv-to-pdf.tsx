"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvToPdf } from "@/lib/tools/pdf";

export function CsvToPdfPage() {
    return (
        <FileTool
            name="CSV To PDF"
            description="CSV To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => csvToPdf(files, fields, text)}
        />
    );
}
