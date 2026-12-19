"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { screenshotStudio } from "@/lib/tools/image";

export function ScreenshotStudioPage() {
    return (
        <FileTool
            name="Screenshot Studio"
            description="Screenshot Studio edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => screenshotStudio(files, fields, text)}
        />
    );
}
