"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonStringUnescape } from "@/lib/tools/data";

export function JsonStringUnescapePage() {
    return (
        <FileTool
            name="JSON String Unescape"
            description="JSON String Unescape transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonStringUnescape(files, fields, text)}
        />
    );
}
