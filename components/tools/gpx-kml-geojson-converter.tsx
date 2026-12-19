"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { gpxKmlGeojsonConverter } from "@/lib/tools/data";

export function GpxKmlGeojsonConverterPage() {
    return (
        <FileTool
            name="GPX KML GEOJSON Converter"
            description="GPX KML GEOJSON Converter transforms tables or structured data locally."
            accept=".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json"
            multiple={false}
            runTool={(files, fields, text) => gpxKmlGeojsonConverter(files, fields, text)}
        />
    );
}
