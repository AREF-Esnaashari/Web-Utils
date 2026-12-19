"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { tableFormatConverter } from "@/lib/tools/data";

export function TableFormatConverterPage() {
    return (
        <FileTool
            name="Table Format Converter"
            description="Table Format Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => tableFormatConverter(files, fields, text)}
        />
    );
}
