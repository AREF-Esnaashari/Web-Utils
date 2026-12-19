"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { paletteFromImage } from "@/lib/tools/image";

export function PaletteFromImagePage() {
    return (
        <FileTool
            name="Palette From Image"
            description="Palette From Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => paletteFromImage(files, fields, text)}
        />
    );
}
