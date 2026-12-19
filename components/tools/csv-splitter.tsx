"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { csvSplitter } from "@/lib/tools/data";

export function CsvSplitterPage() {
    return (
        <FileTool
            name="CSV Splitter"
            description="CSV Splitter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => csvSplitter(files, fields, text)}
        />
    );
}
