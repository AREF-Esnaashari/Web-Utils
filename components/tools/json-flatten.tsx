"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonFlatten } from "@/lib/tools/data";

export function JsonFlattenPage() {
    return (
        <FileTool
            name="JSON Flatten"
            description="JSON Flatten transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonFlatten(files, fields, text)}
        />
    );
}
