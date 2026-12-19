"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonUnflatten } from "@/lib/tools/data";

export function JsonUnflattenPage() {
    return (
        <FileTool
            name="JSON Unflatten"
            description="JSON Unflatten transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonUnflatten(files, fields, text)}
        />
    );
}
