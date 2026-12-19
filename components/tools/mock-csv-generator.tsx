"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { mockCsvGenerator } from "@/lib/tools/data";

export function MockCsvGeneratorPage() {
    return (
        <FileTool
            name="Mock CSV Generator"
            description="Mock CSV Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            allowEmpty
            runTool={(files, fields, text) => mockCsvGenerator(files, fields, text)}
        />
    );
}
