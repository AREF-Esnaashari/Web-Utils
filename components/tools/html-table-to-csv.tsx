"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { htmlTableToCsv } from "@/lib/tools/data";

export function HtmlTableToCsvPage() {
    return (
        <FileTool
            name="HTML Table To CSV"
            description="HTML Table To CSV transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => htmlTableToCsv(files, fields, text)}
        />
    );
}
