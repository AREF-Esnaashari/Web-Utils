"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvRandomSample } from "@/lib/tools/data";

export function CsvRandomSamplePage() {
    return (
        <FileTool
            name="CSV Random Sample"
            description="CSV Random Sample transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvRandomSample(files, fields, text)}
        />
    );
}
