"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { exifEditor } from "@/lib/tools/image";

export function ExifEditorPage() {
    return (
        <FileTool
            name="EXIF Editor"
            description="EXIF Editor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => exifEditor(files, fields, text)}
        />
    );
}
