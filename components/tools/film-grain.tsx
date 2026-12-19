"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { filmGrain } from "@/lib/tools/image";

export function FilmGrainPage() {
    return (
        <FileTool
            name="Film Grain"
            description="Film Grain edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => filmGrain(files, fields, text)}
        />
    );
}
