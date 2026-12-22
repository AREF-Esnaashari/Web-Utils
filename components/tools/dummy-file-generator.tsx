"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "size",
        "label": "Size",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "unit",
        "label": "Unit",
        "type": "select",
        "defaultValue": "mb",
        "options": [
            {
                "value": "b",
                "label": "bytes"
            },
            {
                "value": "kb",
                "label": "KB"
            },
            {
                "value": "mb",
                "label": "MB"
            }
        ]
    },
    {
        "id": "content",
        "label": "Content",
        "type": "select",
        "defaultValue": "zeros",
        "options": [
            {
                "value": "zeros",
                "label": "Zeros (compresses well)"
            },
            {
                "value": "random",
                "label": "Random (incompressible)"
            },
            {
                "value": "text",
                "label": "Repeating text"
            },
            {
                "value": "pattern",
                "label": "Byte pattern"
            }
        ]
    },
    {
        "id": "extension",
        "label": "Extension",
        "defaultValue": "bin"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { dummyFile } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return dummyFile(inputs, fields);
}

export function DummyFileGeneratorPage() {
    return <FileTool name="Dummy File Generator" description="Create files of any size for upload and storage testing." accept="*/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
