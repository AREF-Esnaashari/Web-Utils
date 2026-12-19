"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { mimeTypeLookup } from "@/lib/tools/files";

export function MimeTypeLookupPage() {
    return (
        <FileTool
            name="MIME Type Lookup"
            description="MIME Type Lookup inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => mimeTypeLookup(files, fields, text)}
        />
    );
}
