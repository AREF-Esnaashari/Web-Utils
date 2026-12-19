"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { fileTypeDetector } from "@/lib/tools/files";

export function FileTypeDetectorPage() {
    return (
        <FileTool
            name="File Type Detector"
            description="File Type Detector inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => fileTypeDetector(files, fields, text)}
        />
    );
}
