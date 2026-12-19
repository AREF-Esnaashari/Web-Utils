"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonDiff } from "@/lib/tools/data";

export function JsonDiffPage() {
    return (
        <FileTool
            name="JSON Diff"
            description="JSON Diff transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={true}
            runTool={(files, fields, text) => jsonDiff(files, fields, text)}
        />
    );
}
