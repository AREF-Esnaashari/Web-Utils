"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { readPdfAloud } from "@/lib/tools/pdf";

export function ReadPdfAloudPage() {
    return (
        <FileTool
            name="Read PDF Aloud"
            description="Read PDF Aloud edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => readPdfAloud(files, fields, text)}
        />
    );
}
