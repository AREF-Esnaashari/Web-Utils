"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { sqlInClauseGenerator } from "@/lib/tools/data";

export function SqlInClauseGeneratorPage() {
    return (
        <FileTool
            name="SQL In Clause Generator"
            description="SQL In Clause Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => sqlInClauseGenerator(files, fields, text)}
        />
    );
}
