"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvDiff } from "@/lib/tools/data";

export function CsvDiffPage() {
    return (
        <FileTool
            name="CSV Diff"
            description="CSV Diff transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={true}
            runTool={(files, fields, text) => csvDiff(files, fields, text)}
        />
    );
}
