"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { ndjsonConverter } from "@/lib/tools/data";

export function NdjsonConverterPage() {
    return (
        <FileTool
            name="Ndjson Converter"
            description="Ndjson Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => ndjsonConverter(files, fields, text)}
        />
    );
}
