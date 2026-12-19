"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { combinePdfAndImages } from "@/lib/tools/pdf";

export function CombinePdfAndImagesPage() {
    return (
        <FileTool
            name="Combine PDF And Images"
            description="Combine PDF And Images edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
            multiple={true}
            runTool={(files, fields, text) => combinePdfAndImages(files, fields, text)}
        />
    );
}
