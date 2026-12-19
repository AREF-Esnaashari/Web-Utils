"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { exifViewer } from "@/lib/tools/security";

export function ExifViewerPage() {
    return (
        <FileTool
            name="EXIF Viewer"
            description="EXIF Viewer hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => exifViewer(files, fields, text)}
        />
    );
}
