"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvPivotTable } from "@/lib/tools/data";

export function CsvPivotTablePage() {
    return (
        <FileTool
            name="CSV Pivot Table"
            description="CSV Pivot Table transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvPivotTable(files, fields, text)}
        />
    );
}
