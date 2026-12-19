"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvFormatter } from "@/lib/tools/data";

export function CsvFormatterPage() {
    return (
        <FileTool
            name="CSV Formatter"
            description="CSV Formatter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvFormatter(files, fields, text)}
        />
    );
}
