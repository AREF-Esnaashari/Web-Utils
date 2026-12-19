"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { gifMaker } from "@/lib/tools/image";

export function GifMakerPage() {
    return (
        <FileTool
            name="GIF Maker"
            description="GIF Maker edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => gifMaker(files, fields, text)}
        />
    );
}
