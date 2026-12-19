"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfPageOrganizer } from "@/lib/tools/pdf";

export function PdfPageOrganizerPage() {
    return (
        <FileTool
            name="PDF Page Organizer"
            description="PDF Page Organizer edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfPageOrganizer(files, fields, text)}
        />
    );
}
