"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { csvJsonConverter } from "@/lib/tools/data";

export function CsvJsonConverterPage() {
    return (
        <FileTool
            name="CSV JSON Converter"
            description="CSV JSON Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvJsonConverter(files, fields, text)}
        />
    );
}
