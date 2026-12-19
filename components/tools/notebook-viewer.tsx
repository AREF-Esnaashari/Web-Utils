"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { notebookViewer } from "@/lib/tools/files";

export function NotebookViewerPage() {
    return (
        <FileTool
            name="Notebook Viewer"
            description="Notebook Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => notebookViewer(files, fields, text)}
        />
    );
}
