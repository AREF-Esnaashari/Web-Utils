"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { extractPdfImages } from "@/lib/tools/pdf";

export function ExtractPdfImagesPage() {
    return (
        <FileTool
            name="Extract PDF Images"
            description="Extract PDF Images edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => extractPdfImages(files, fields, text)}
        />
    );
}
