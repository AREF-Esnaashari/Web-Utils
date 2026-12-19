"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvToTsv } from "@/lib/tools/data";

export function CsvToTsvPage() {
    return (
        <FileTool
            name="CSV To TSV"
            description="CSV To TSV transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvToTsv(files, fields, text)}
        />
    );
}
