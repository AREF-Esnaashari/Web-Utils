"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { stripImageMetadata } from "@/lib/tools/image";

export function StripImageMetadataPage() {
    return (
        <FileTool
            name="Strip Image Metadata"
            description="Strip Image Metadata edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => stripImageMetadata(files, fields, text)}
        />
    );
}
