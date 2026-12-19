"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvValidator } from "@/lib/tools/data";

export function CsvValidatorPage() {
    return (
        <FileTool
            name="CSV Validator"
            description="CSV Validator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvValidator(files, fields, text)}
        />
    );
}
