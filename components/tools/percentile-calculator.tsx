"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { percentileCalculator } from "@/lib/tools/data";

export function PercentileCalculatorPage() {
    return (
        <FileTool
            name="Percentile Calculator"
            description="Percentile Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => percentileCalculator(files, fields, text)}
        />
    );
}
