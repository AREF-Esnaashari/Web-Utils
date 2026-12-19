"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfBookmarksEditor } from "@/lib/tools/pdf";

export function PdfBookmarksEditorPage() {
    return (
        <FileTool
            name="PDF Bookmarks Editor"
            description="PDF Bookmarks Editor edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfBookmarksEditor(files, fields, text)}
        />
    );
}
