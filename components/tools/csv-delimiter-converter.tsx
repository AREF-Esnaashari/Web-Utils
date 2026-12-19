"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvDelimiterConverter } from "@/lib/tools/data";

export function CsvDelimiterConverterPage() {
    return (
        <FileTool
            name="CSV Delimiter Converter"
            description="CSV Delimiter Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvDelimiterConverter(files, fields, text)}
        />
    );
}
