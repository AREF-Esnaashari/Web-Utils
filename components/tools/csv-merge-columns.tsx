"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvMergeColumns } from "@/lib/tools/data";

export function CsvMergeColumnsPage() {
    return (
        <FileTool
            name="CSV Merge Columns"
            description="CSV Merge Columns transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={true}
            runTool={(files, fields, text) => csvMergeColumns(files, fields, text)}
        />
    );
}
