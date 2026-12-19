"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fileSplitterJoiner } from "@/lib/tools/files";

export function FileSplitterJoinerPage() {
    return (
        <FileTool
            name="File Splitter Joiner"
            description="File Splitter Joiner inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => fileSplitterJoiner(files, fields, text)}
        />
    );
}
