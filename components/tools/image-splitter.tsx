"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageSplitter } from "@/lib/tools/image";

export function ImageSplitterPage() {
    return (
        <FileTool
            name="Image Splitter"
            description="Image Splitter edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageSplitter(files, fields, text)}
        />
    );
}
