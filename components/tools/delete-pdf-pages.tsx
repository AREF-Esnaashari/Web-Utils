"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { deletePdfPages } from "@/lib/tools/pdf";

export function DeletePdfPagesPage() {
    return (
        <FileTool
            name="Delete PDF Pages"
            description="Delete PDF Pages edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            fields={[{"id":"a","label":"Start page","type":"number","placeholder":"1"},{"id":"b","label":"End page","type":"number","placeholder":"1"}]}
            runTool={(files, fields, text) => deletePdfPages(files, fields, text)}
        />
    );
}
