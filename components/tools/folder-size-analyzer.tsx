"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { folderSizeAnalyzer } from "@/lib/tools/files";

export function FolderSizeAnalyzerPage() {
    return (
        <FileTool
            name="Folder Size Analyzer"
            description="Folder Size Analyzer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => folderSizeAnalyzer(files, fields, text)}
        />
    );
}
