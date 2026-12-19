"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageToSvgTracer } from "@/lib/tools/image";

export function ImageToSvgTracerPage() {
    return (
        <FileTool
            name="Image To SVG Tracer"
            description="Image To SVG Tracer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageToSvgTracer(files, fields, text)}
        />
    );
}
