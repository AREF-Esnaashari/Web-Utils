"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { normalDistributionCalculator } from "@/lib/tools/data";

export function NormalDistributionCalculatorPage() {
    return (
        <FileTool
            name="Normal Distribution Calculator"
            description="Normal Distribution Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => normalDistributionCalculator(files, fields, text)}
        />
    );
}
