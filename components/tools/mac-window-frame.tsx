"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { macWindowFrame } from "@/lib/tools/image";

export function MacWindowFramePage() {
    return (
        <FileTool
            name="MAC Window Frame"
            description="MAC Window Frame edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => macWindowFrame(files, fields, text)}
        />
    );
}
