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
                "value": "split",
                "label": "Split"
            },
            {
                "value": "join",
                "label": "Join"
            }
        ]
    },
    {
        "id": "size",
        "label": "Part size",
        "defaultValue": "10",
        "type": "number"
    },
    {
        "id": "unit",
        "label": "Unit",
        "type": "select",
        "defaultValue": "mb",
        "options": [
            {
                "value": "mb",
                "label": "MB"
            },
            {
                "value": "kb",
                "label": "KB"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { splitOrJoin } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitOrJoin(inputs, fields);
}

export function FileSplitterJoinerPage() {
    return <FileTool name="File Splitter Joiner" description="Split large files into parts and join them back." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
