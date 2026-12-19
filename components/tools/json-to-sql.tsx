"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonToSql } from "@/lib/tools/data";

export function JsonToSqlPage() {
    return (
        <FileTool
            name="JSON To SQL"
            description="JSON To SQL transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonToSql(files, fields, text)}
        />
    );
}
