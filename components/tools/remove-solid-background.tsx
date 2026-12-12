"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { removeSolidBackground } from "@/lib/tools/image";

export function RemoveSolidBackgroundPage() {
    return (
        <FileTool
            name="Remove Solid Background"
            description="Remove Solid Background edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => removeSolidBackground(files, fields, text)}
        />
    );
}
