"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { weightedAverageCalculator } from "@/lib/tools/data";

export function WeightedAverageCalculatorPage() {
    return (
        <FileTool
            name="Weighted Average Calculator"
            description="Weighted Average Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => weightedAverageCalculator(files, fields, text)}
        />
    );
}
