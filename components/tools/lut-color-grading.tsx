"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { lutColorGrading } from "@/lib/tools/image";

export function LutColorGradingPage() {
    return (
        <FileTool
            name="Lut Color Grading"
            description="Lut Color Grading edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => lutColorGrading(files, fields, text)}
        />
    );
}
