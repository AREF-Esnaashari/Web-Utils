"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "to",
        "label": "Convert to",
        "type": "select",
        "defaultValue": "geojson",
        "options": [
            {
                "value": "geojson",
                "label": "GeoJSON"
            },
            {
                "value": "gpx",
                "label": "GPX"
            },
            {
                "value": "kml",
                "label": "KML"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { convertGeoFile } = await import("@/lib/file-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return convertGeoFile(inputs, fields);
}

export function GpxKmlGeojsonConverterPage() {
    return <FileTool name="GPX KML GEOJSON Converter" description="Convert GPS tracks between GPX, KML and GeoJSON." accept=".gpx,.kml,.geojson,.json" multiple={false} fields={FIELDS} runTool={runTool} />;
}
