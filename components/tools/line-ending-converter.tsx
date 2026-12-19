"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { lineEndingConverter } from "@/lib/tools/files";

export function LineEndingConverterPage() {
    return (
        <FileTool
            name="Line Ending Converter"
            description="Line Ending Converter inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => lineEndingConverter(files, fields, text)}
        />
    );
}
