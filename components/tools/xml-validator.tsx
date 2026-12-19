"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { xmlValidator } from "@/lib/tools/data";

export function XmlValidatorPage() {
    return (
        <FileTool
            name="XML Validator"
            description="XML Validator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => xmlValidator(files, fields, text)}
        />
    );
}
