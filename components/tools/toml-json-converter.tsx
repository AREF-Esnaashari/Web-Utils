"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { tomlJsonConverter } from "@/lib/tools/data";

export function TomlJsonConverterPage() {
    return (
        <FileTool
            name="TOML JSON Converter"
            description="TOML JSON Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => tomlJsonConverter(files, fields, text)}
        />
    );
}
