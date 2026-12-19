"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { faviconGenerator } from "@/lib/tools/image";

export function FaviconGeneratorPage() {
    return (
        <FileTool
            name="Favicon Generator"
            description="Favicon Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => faviconGenerator(files, fields, text)}
        />
    );
}
