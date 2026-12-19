"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { dominantColorExtractor } from "@/lib/tools/image";

export function DominantColorExtractorPage() {
    return (
        <FileTool
            name="Dominant Color Extractor"
            description="Dominant Color Extractor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => dominantColorExtractor(files, fields, text)}
        />
    );
}
