"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { docxViewer } from "@/lib/tools/files";

export function DocxViewerPage() {
    return (
        <FileTool
            name="DOCX Viewer"
            description="DOCX Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => docxViewer(files, fields, text)}
        />
    );
}
