"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { invertPdfColors } from "@/lib/tools/pdf";

export function InvertPdfColorsPage() {
    return (
        <FileTool
            name="Invert PDF Colors"
            description="Invert PDF Colors edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => invertPdfColors(files, fields, text)}
        />
    );
}
