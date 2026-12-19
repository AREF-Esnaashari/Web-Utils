"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageColorBlindnessPreview } from "@/lib/tools/image";

export function ImageColorBlindnessPreviewPage() {
    return (
        <FileTool
            name="Image Color Blindness Preview"
            description="Image Color Blindness Preview edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            fields={[{ id: "mode", label: "Color Blindness Mode (deuteranopia, protanopia or tritanopia)", placeholder: "deuteranopia" }]}
            runTool={(files, fields, text) => imageColorBlindnessPreview(files, fields, text)}
        />
    );
}
