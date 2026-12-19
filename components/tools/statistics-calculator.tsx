"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { statisticsCalculator } from "@/lib/tools/data";

export function StatisticsCalculatorPage() {
    return (
        <FileTool
            name="Statistics Calculator"
            description="Statistics Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => statisticsCalculator(files, fields, text)}
        />
    );
}
