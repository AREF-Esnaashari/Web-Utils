"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pattern",
        "label": "Pattern ({name} {ext} {n:3} {date})",
        "defaultValue": "{name}-{n:3}"
    },
    {
        "id": "start",
        "label": "Start number",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "find",
        "label": "Find",
        "defaultValue": ""
    },
    {
        "id": "replace",
        "label": "Replace with",
        "defaultValue": ""
    },
    {
        "id": "case",
        "label": "Case",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Keep"
            },
            {
                "value": "lower",
                "label": "lower"
            },
            {
                "value": "upper",
                "label": "UPPER"
            },
            {
                "value": "kebab",
                "label": "kebab-case"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { batchRename } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchRename(inputs, fields);
}

export function BatchFileRenamePage() {
    return <FileTool name="Batch File Rename" description="Rename many files with patterns, numbering and find/replace." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
