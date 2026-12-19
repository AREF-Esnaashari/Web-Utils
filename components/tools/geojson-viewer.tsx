"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { geojsonViewer } from "@/lib/tools/data";

export function GeojsonViewerPage() {
    return (
        <FileTool
            name="GEOJSON Viewer"
            description="GEOJSON Viewer transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => geojsonViewer(files, fields, text)}
        />
    );
}
