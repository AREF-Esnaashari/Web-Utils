"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageCropper } from "@/lib/tools/image";

export function ImageCropperPage() {
    return (
        <FileTool
            name="Image Cropper"
            description="Image Cropper edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => imageCropper(files, fields, text)}
        />
    );
}
