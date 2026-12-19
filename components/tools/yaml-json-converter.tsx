"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { yamlJsonConverter } from "@/lib/tools/data";

export function YamlJsonConverterPage() {
    return (
        <FileTool
            name="YAML JSON Converter"
            description="YAML JSON Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => yamlJsonConverter(files, fields, text)}
        />
    );
}
