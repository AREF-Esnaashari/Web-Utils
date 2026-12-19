"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonStringEscape } from "@/lib/tools/data";

export function JsonStringEscapePage() {
    return (
        <FileTool
            name="JSON String Escape"
            description="JSON String Escape transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonStringEscape(files, fields, text)}
        />
    );
}
