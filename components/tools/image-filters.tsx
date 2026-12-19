"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageFilters } from "@/lib/tools/image";

export function ImageFiltersPage() {
    return (
        <FileTool
            name="Image Filters"
            description="Image Filters edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageFilters(files, fields, text)}
        />
    );
}
