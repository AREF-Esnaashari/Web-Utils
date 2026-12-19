"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonToCsv } from "@/lib/tools/data";

export function JsonToCsvPage() {
    return (
        <FileTool
            name="JSON To CSV"
            description="JSON To CSV transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonToCsv(files, fields, text)}
        />
    );
}
