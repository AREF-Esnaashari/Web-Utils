"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvJoin } from "@/lib/tools/data";

export function CsvJoinPage() {
    return (
        <FileTool
            name="CSV Join"
            description="CSV Join transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={true}
            runTool={(files, fields, text) => csvJoin(files, fields, text)}
        />
    );
}
