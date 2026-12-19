"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { linearRegressionCalculator } from "@/lib/tools/data";

export function LinearRegressionCalculatorPage() {
    return (
        <FileTool
            name="Linear Regression Calculator"
            description="Linear Regression Calculator transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => linearRegressionCalculator(files, fields, text)}
        />
    );
}
