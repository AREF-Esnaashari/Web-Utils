"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { phoneMockup } from "@/lib/tools/image";

export function PhoneMockupPage() {
    return (
        <FileTool
            name="Phone Mockup"
            description="Phone Mockup edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => phoneMockup(files, fields, text)}
        />
    );
}
