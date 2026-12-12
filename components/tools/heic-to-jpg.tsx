"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { heicToJpg } from "@/lib/tools/image";

export function HeicToJpgPage() {
    return (
        <FileTool
            name="HEIC To JPG"
            description="HEIC To JPG edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => heicToJpg(files, fields, text)}
        />
    );
}
