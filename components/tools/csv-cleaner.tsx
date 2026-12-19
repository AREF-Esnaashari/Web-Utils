"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvCleaner } from "@/lib/tools/data";

export function CsvCleanerPage() {
    return (
        <FileTool
            name="CSV Cleaner"
            description="CSV Cleaner transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvCleaner(files, fields, text)}
        />
    );
}
