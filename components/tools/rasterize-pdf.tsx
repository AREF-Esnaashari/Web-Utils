"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { rasterizePdf } from "@/lib/tools/pdf";

export function RasterizePdfPage() {
    return (
        <FileTool
            name="Rasterize PDF"
            description="Rasterize PDF edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => rasterizePdf(files, fields, text)}
        />
    );
}
