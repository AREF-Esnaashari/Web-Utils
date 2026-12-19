"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonValidator } from "@/lib/tools/data";

export function JsonValidatorPage() {
    return (
        <FileTool
            name="JSON Validator"
            description="JSON Validator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonValidator(files, fields, text)}
        />
    );
}
