"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { parquetViewer } from "@/lib/tools/data";

export function ParquetViewerPage() {
    return (
        <FileTool
            name="Parquet Viewer"
            description="Parquet Viewer transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => parquetViewer(files, fields, text)}
        />
    );
}
