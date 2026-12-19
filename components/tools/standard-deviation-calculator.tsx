"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { standardDeviationCalculator } from "@/lib/tools/data";

export function StandardDeviationCalculatorPage() {
    return (
        <FileTool
            name="Standard Deviation Calculator"
            description="Standard Deviation Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => standardDeviationCalculator(files, fields, text)}
        />
    );
}
