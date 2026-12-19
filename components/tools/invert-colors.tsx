"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { invertColors } from "@/lib/tools/image";

export function InvertColorsPage() {
    return (
        <FileTool
            name="Invert Colors"
            description="Invert Colors edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => invertColors(files, fields, text)}
        />
    );
}
