"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { thresholdImage } from "@/lib/tools/image";

export function ThresholdImagePage() {
    return (
        <FileTool
            name="Threshold Image"
            description="Threshold Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => thresholdImage(files, fields, text)}
        />
    );
}
