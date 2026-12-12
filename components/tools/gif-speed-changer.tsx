"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { gifSpeedChanger } from "@/lib/tools/image";

export function GifSpeedChangerPage() {
    return (
        <FileTool
            name="GIF Speed Changer"
            description="GIF Speed Changer edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => gifSpeedChanger(files, fields, text)}
        />
    );
}
