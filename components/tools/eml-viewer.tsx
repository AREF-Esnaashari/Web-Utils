"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { emlViewer } from "@/lib/tools/files";

export function EmlViewerPage() {
    return (
        <FileTool
            name="Eml Viewer"
            description="Eml Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => emlViewer(files, fields, text)}
        />
    );
}
