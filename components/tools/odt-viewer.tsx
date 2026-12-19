"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { odtViewer } from "@/lib/tools/files";

export function OdtViewerPage() {
    return (
        <FileTool
            name="Odt Viewer"
            description="Odt Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => odtViewer(files, fields, text)}
        />
    );
}
