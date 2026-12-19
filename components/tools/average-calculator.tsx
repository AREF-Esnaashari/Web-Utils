"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { averageCalculator } from "@/lib/tools/data";

export function AverageCalculatorPage() {
    return (
        <FileTool
            name="Average Calculator"
            description="Average Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => averageCalculator(files, fields, text)}
        />
    );
}
