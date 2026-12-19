"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { dotenvIniConverter } from "@/lib/tools/data";

export function DotenvIniConverterPage() {
    return (
        <FileTool
            name="Dotenv Ini Converter"
            description="Dotenv Ini Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => dotenvIniConverter(files, fields, text)}
        />
    );
}
