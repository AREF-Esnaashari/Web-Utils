"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { solarizeImage } from "@/lib/tools/image";

export function SolarizeImagePage() {
    return (
        <FileTool
            name="Solarize Image"
            description="Solarize Image edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => solarizeImage(files, fields, text)}
        />
    );
}
