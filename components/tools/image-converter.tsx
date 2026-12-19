"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageConverter } from "@/lib/tools/image";

export function ImageConverterPage() {
    return (
        <FileTool
            name="Image Converter"
            description="Image Converter edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageConverter(files, fields, text)}
        />
    );
}
