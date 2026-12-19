"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { addImageToPdf } from "@/lib/tools/pdf";

export function AddImageToPdfPage() {
    return (
        <FileTool
            name="Add Image To PDF"
            description="Add Image To PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={false}
            runTool={(files, fields, text) => addImageToPdf(files, fields, text)}
        />
    );
}
