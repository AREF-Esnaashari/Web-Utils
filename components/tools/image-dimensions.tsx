"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageDimensions } from "@/lib/tools/image";

export function ImageDimensionsPage() {
    return (
        <FileTool
            name="Image Dimensions"
            description="Image Dimensions edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageDimensions(files, fields, text)}
        />
    );
}
