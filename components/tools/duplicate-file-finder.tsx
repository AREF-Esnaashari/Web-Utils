"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { duplicateFileFinder } from "@/lib/tools/files";

export function DuplicateFileFinderPage() {
    return (
        <FileTool
            name="Duplicate File Finder"
            description="Duplicate File Finder inspects or converts files in this browser."
            accept="*/*"
            multiple={true}
            runTool={(files, fields, text) => duplicateFileFinder(files, fields, text)}
        />
    );
}
