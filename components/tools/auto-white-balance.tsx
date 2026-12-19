"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { autoWhiteBalance } from "@/lib/tools/image";

export function AutoWhiteBalancePage() {
    return (
        <FileTool
            name="Auto White Balance"
            description="Auto White Balance edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => autoWhiteBalance(files, fields, text)}
        />
    );
}
