"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { sqlInsertGenerator } from "@/lib/tools/data";

export function SqlInsertGeneratorPage() {
    return (
        <FileTool
            name="SQL Insert Generator"
            description="SQL Insert Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => sqlInsertGenerator(files, fields, text)}
        />
    );
}
