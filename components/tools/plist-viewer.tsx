"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { plistViewer } from "@/lib/tools/files";

export function PlistViewerPage() {
    return (
        <FileTool
            name="Plist Viewer"
            description="Plist Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => plistViewer(files, fields, text)}
        />
    );
}
