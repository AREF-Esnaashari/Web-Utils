"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { hexViewer } from "@/lib/tools/files";

export function HexViewerPage() {
    return (
        <FileTool
            name="HEX Viewer"
            description="HEX Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => hexViewer(files, fields, text)}
        />
    );
}
