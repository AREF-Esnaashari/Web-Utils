"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "start",
        "label": "First row (0-based)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "rows",
        "label": "Rows",
        "defaultValue": "100",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { viewParquet } = await import("@/lib/parquet");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewParquet(inputs, fields);
}

export function ParquetViewerPage() {
    return <FileTool name="Parquet Viewer" description="Open Apache Parquet files: schema, row groups and rows, with CSV and JSON export." accept=".parquet,application/vnd.apache.parquet" multiple={false} fields={FIELDS} runTool={runTool} />;
}
