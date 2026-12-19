"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonMinifier } from "@/lib/tools/data";

export function JsonMinifierPage() {
    return (
        <FileTool
            name="JSON Minifier"
            description="JSON Minifier transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonMinifier(files, fields, text)}
        />
    );
}
