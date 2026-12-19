"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { xmlToJson } from "@/lib/tools/data";

export function XmlToJsonPage() {
    return (
        <FileTool
            name="XML To JSON"
            description="XML To JSON transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => xmlToJson(files, fields, text)}
        />
    );
}
