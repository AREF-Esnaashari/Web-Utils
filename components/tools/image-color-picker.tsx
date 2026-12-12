"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { imageColorPicker } from "@/lib/tools/image";

export function ImageColorPickerPage() {
    return (
        <FileTool
            name="Image Color Picker"
            description="Image Color Picker edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageColorPicker(files, fields, text)}
        />
    );
}
