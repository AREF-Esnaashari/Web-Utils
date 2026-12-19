"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { browserMockup } from "@/lib/tools/image";

export function BrowserMockupPage() {
    return (
        <FileTool
            name="Browser Mockup"
            description="Browser Mockup edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => browserMockup(files, fields, text)}
        />
    );
}
