"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { zipBrowser } from "@/lib/tools/files";

export function ZipBrowserPage() {
    return (
        <FileTool
            name="Zip Browser"
            description="Zip Browser inspects or converts files in this browser."
            accept=".zip,application/zip,*/*"
            multiple={false}
            runTool={(files, fields, text) => zipBrowser(files, fields, text)}
        />
    );
}
