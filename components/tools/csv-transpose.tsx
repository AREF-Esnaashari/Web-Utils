"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvTranspose } from "@/lib/tools/data";

export function CsvTransposePage() {
    return (
        <FileTool
            name="CSV Transpose"
            description="CSV Transpose transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvTranspose(files, fields, text)}
        />
    );
}
