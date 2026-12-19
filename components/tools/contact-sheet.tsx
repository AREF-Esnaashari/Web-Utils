"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { contactSheet } from "@/lib/tools/image";

export function ContactSheetPage() {
    return (
        <FileTool
            name="Contact Sheet"
            description="Contact Sheet edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={true}
            runTool={(files, fields, text) => contactSheet(files, fields, text)}
        />
    );
}
