"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvSplitColumn } from "@/lib/tools/data";

export function CsvSplitColumnPage() {
    return (
        <FileTool
            name="CSV Split Column"
            description="CSV Split Column transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvSplitColumn(files, fields, text)}
        />
    );
}
