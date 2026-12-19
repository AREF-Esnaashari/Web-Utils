"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { makeImageSquare } from "@/lib/tools/image";

export function MakeImageSquarePage() {
    return (
        <FileTool
            name="Make Image Square"
            description="Make Image Square edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => makeImageSquare(files, fields, text)}
        />
    );
}
