"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { posterSplitter } from "@/lib/tools/image";

export function PosterSplitterPage() {
    return (
        <FileTool
            name="Poster Splitter"
            description="Poster Splitter edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => posterSplitter(files, fields, text)}
        />
    );
}
