"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { frequencyCounter } from "@/lib/tools/data";

export function FrequencyCounterPage() {
    return (
        <FileTool
            name="Frequency Counter"
            description="Frequency Counter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => frequencyCounter(files, fields, text)}
        />
    );
}
