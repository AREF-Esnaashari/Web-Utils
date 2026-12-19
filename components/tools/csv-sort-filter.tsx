"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvSortFilter } from "@/lib/tools/data";

export function CsvSortFilterPage() {
    return (
        <FileTool
            name="CSV Sort Filter"
            description="CSV Sort Filter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvSortFilter(files, fields, text)}
        />
    );
}
