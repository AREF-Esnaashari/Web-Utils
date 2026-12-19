"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { extractOddEvenPages } from "@/lib/tools/pdf";

export function ExtractOddEvenPagesPage() {
    return (
        <FileTool
            name="Extract ODD EVEN Pages"
            description="Extract ODD EVEN Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => extractOddEvenPages(files, fields, text)}
        />
    );
}
