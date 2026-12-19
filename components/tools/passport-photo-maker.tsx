"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { passportPhotoMaker } from "@/lib/tools/image";

export function PassportPhotoMakerPage() {
    return (
        <FileTool
            name="Passport Photo Maker"
            description="Passport Photo Maker edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => passportPhotoMaker(files, fields, text)}
        />
    );
}
