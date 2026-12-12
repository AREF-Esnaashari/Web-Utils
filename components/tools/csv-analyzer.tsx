"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { csvAnalyzer } from "@/lib/tools/data";

export function CsvAnalyzerPage() {
    return (
        <FileTool
            name="CSV Analyzer"
            description="CSV Analyzer transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvAnalyzer(files, fields, text)}
        />
    );
}
