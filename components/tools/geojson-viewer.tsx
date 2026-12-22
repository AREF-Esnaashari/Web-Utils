"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewGeojson } = await import("@/lib/file-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewGeojson(inputs);
}

export function GeojsonViewerPage() {
    return <FileTool name="GEOJSON Viewer" description="Summarise GeoJSON, GPX or KML files and preview them as an SVG map." accept=".geojson,.json,.gpx,.kml" multiple={false} fields={FIELDS} runTool={runTool} />;
}
