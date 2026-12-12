"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { folderOverview } from "@/lib/tools/files";

export function FolderOverviewPage() {
    return (
        <FileTool
            name="Folder Overview"
            description="Folder Overview inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => folderOverview(files, fields, text)}
        />
    );
}
