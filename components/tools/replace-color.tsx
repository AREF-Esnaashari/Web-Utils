"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { replaceColor } from "@/lib/tools/image";

export function ReplaceColorPage() {
    return (
        <FileTool
            name="Replace Color"
            description="Replace Color edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => replaceColor(files, fields, text)}
        />
    );
}
