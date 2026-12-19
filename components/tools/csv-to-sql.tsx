"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvToSql } from "@/lib/tools/data";

export function CsvToSqlPage() {
    return (
        <FileTool
            name="CSV To SQL"
            description="CSV To SQL transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvToSql(files, fields, text)}
        />
    );
}
