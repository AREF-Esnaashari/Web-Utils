"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { tsvToCsv } from "@/lib/tools/data";

export function TsvToCsvPage() {
    return (
        <FileTool
            name="TSV To CSV"
            description="TSV To CSV transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => tsvToCsv(files, fields, text)}
        />
    );
}
