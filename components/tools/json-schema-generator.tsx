"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonSchemaGenerator } from "@/lib/tools/data";

export function JsonSchemaGeneratorPage() {
    return (
        <FileTool
            name="JSON Schema Generator"
            description="JSON Schema Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonSchemaGenerator(files, fields, text)}
        />
    );
}
