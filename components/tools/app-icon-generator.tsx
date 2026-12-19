"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { appIconGenerator } from "@/lib/tools/image";

export function AppIconGeneratorPage() {
    return (
        <FileTool
            name="App Icon Generator"
            description="App Icon Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => appIconGenerator(files, fields, text)}
        />
    );
}
