"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { batchCropToRatio } from "@/lib/tools/image";

export function BatchCropToRatioPage() {
    return (
        <FileTool
            name="Batch Crop To Ratio"
            description="Batch Crop To Ratio edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => batchCropToRatio(files, fields, text)}
        />
    );
}
