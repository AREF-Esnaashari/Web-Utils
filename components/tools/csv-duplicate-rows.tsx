"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvDuplicateRows } from "@/lib/tools/data";

export function CsvDuplicateRowsPage() {
    return (
        <FileTool
            name="CSV Duplicate Rows"
            description="CSV Duplicate Rows transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvDuplicateRows(files, fields, text)}
        />
    );
}
