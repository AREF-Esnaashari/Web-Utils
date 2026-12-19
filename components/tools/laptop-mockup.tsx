"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { laptopMockup } from "@/lib/tools/image";

export function LaptopMockupPage() {
    return (
        <FileTool
            name="Laptop Mockup"
            description="Laptop Mockup edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => laptopMockup(files, fields, text)}
        />
    );
}
