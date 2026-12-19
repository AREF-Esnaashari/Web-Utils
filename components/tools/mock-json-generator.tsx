"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { mockJsonGenerator } from "@/lib/tools/data";

export function MockJsonGeneratorPage() {
    return (
        <FileTool
            name="Mock JSON Generator"
            description="Mock JSON Generator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            allowEmpty
            runTool={(files, fields, text) => mockJsonGenerator(files, fields, text)}
        />
    );
}
