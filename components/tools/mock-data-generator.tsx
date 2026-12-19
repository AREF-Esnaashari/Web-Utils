"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { mockDataGenerator } from "@/lib/tools/data";

export function MockDataGeneratorPage() {
    return (
        <FileTool
            name="Mock Data Generator"
            description="Mock Data Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            allowEmpty
            runTool={(files, fields, text) => mockDataGenerator(files, fields, text)}
        />
    );
}
