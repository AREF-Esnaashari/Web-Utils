"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonSortKeys } from "@/lib/tools/data";

export function JsonSortKeysPage() {
    return (
        <FileTool
            name="JSON Sort Keys"
            description="JSON Sort Keys transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonSortKeys(files, fields, text)}
        />
    );
}
