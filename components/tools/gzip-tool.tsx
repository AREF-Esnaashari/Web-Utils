"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "compress",
                "label": "Compress"
            },
            {
                "value": "decompress",
                "label": "Decompress"
            }
        ]
    },
    {
        "id": "level",
        "label": "Level",
        "type": "select",
        "defaultValue": "9",
        "options": [
            {
                "value": "1",
                "label": "1"
            },
            {
                "value": "3",
                "label": "3"
            },
            {
                "value": "6",
                "label": "6"
            },
            {
                "value": "9",
                "label": "9"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { gzipTool } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return gzipTool(inputs, fields);
}

export function GzipToolPage() {
    return <FileTool name="Gzip Tool" description="Compress files to .gz or decompress gzip files." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
