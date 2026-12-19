"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { splitPdfByBookmarks } from "@/lib/tools/pdf";

export function SplitPdfByBookmarksPage() {
    return (
        <FileTool
            name="Split PDF By Bookmarks"
            description="Split PDF By Bookmarks edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => splitPdfByBookmarks(files, fields, text)}
        />
    );
}
