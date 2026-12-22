"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "offset",
        "label": "Start offset (decimal or 0x…)",
        "defaultValue": "0"
    },
    {
        "id": "length",
        "label": "Bytes to show",
        "defaultValue": "4096",
        "type": "number"
    },
    {
        "id": "width",
        "label": "Bytes per row",
        "type": "select",
        "defaultValue": "16",
        "options": [
            {
                "value": "8",
                "label": "8"
            },
            {
                "value": "16",
                "label": "16"
            },
            {
                "value": "32",
                "label": "32"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { hexView } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return hexView(inputs, fields);
}

export function HexViewerPage() {
    return <FileTool name="Hex Viewer" description="View any file as a hex dump with offsets and ASCII." accept="*/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
