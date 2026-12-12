"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { exifRemover } from "@/lib/tools/security";

export function ExifRemoverPage() {
    return (
        <FileTool
            name="EXIF Remover"
            description="EXIF Remover hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => exifRemover(files, fields, text)}
        />
    );
}
