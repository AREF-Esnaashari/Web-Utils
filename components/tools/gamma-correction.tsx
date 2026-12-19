"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { gammaCorrection } from "@/lib/tools/image";

export function GammaCorrectionPage() {
    return (
        <FileTool
            name="Gamma Correction"
            description="Gamma Correction edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => gammaCorrection(files, fields, text)}
        />
    );
}
