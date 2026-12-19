"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { windowsWindowFrame } from "@/lib/tools/image";

export function WindowsWindowFramePage() {
    return (
        <FileTool
            name="Windows Window Frame"
            description="Windows Window Frame edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => windowsWindowFrame(files, fields, text)}
        />
    );
}
