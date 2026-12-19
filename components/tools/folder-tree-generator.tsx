"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { folderTreeGenerator } from "@/lib/tools/files";

export function FolderTreeGeneratorPage() {
    return (
        <FileTool
            name="Folder Tree Generator"
            description="Folder Tree Generator inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => folderTreeGenerator(files, fields, text)}
        />
    );
}
