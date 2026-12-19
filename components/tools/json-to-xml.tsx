"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonToXml } from "@/lib/tools/data";

export function JsonToXmlPage() {
    return (
        <FileTool
            name="JSON To XML"
            description="JSON To XML transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonToXml(files, fields, text)}
        />
    );
}
