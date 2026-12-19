"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { json5ToJson } from "@/lib/tools/data";

export function Json5ToJsonPage() {
    return (
        <FileTool
            name="Json5 To JSON"
            description="Json5 To JSON transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => json5ToJson(files, fields, text)}
        />
    );
}
