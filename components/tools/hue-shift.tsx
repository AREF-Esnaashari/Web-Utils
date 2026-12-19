"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { hueShift } from "@/lib/tools/image";

export function HueShiftPage() {
    return (
        <FileTool
            name="Hue Shift"
            description="Hue Shift edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => hueShift(files, fields, text)}
        />
    );
}
