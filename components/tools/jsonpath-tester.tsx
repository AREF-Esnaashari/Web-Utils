"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { jsonpathTester } from "@/lib/tools/data";

export function JsonpathTesterPage() {
    return (
        <FileTool
            name="Jsonpath Tester"
            description="Jsonpath Tester transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => jsonpathTester(files, fields, text)}
        />
    );
}
