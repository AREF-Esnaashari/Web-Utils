"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { removeWhiteBackground } from "@/lib/tools/image";

export function RemoveWhiteBackgroundPage() {
    return (
        <FileTool
            name="Remove White Background"
            description="Remove White Background edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => removeWhiteBackground(files, fields, text)}
        />
    );
}
