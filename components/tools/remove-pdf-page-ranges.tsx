"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { removePdfPageRanges } from "@/lib/tools/pdf";

export function RemovePdfPageRangesPage() {
    return (
        <FileTool
            name="Remove PDF Page Ranges"
            description="Remove PDF Page Ranges edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => removePdfPageRanges(files, fields, text)}
        />
    );
}
