"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvMissingValues } from "@/lib/tools/data";

export function CsvMissingValuesPage() {
    return (
        <FileTool
            name="CSV Missing Values"
            description="CSV Missing Values transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvMissingValues(files, fields, text)}
        />
    );
}
