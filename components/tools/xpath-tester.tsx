"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { xpathTester } from "@/lib/tools/data";

export function XpathTesterPage() {
    return (
        <FileTool
            name="Xpath Tester"
            description="Xpath Tester transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => xpathTester(files, fields, text)}
        />
    );
}
