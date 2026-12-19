"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fillPdfForm } from "@/lib/tools/pdf";

export function FillPdfFormPage() {
    return (
        <FileTool
            name="Fill PDF Form"
            description="Fill PDF Form edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => fillPdfForm(files, fields, text)}
        />
    );
}
