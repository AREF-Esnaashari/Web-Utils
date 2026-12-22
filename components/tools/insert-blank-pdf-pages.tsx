"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "after",
        "label": "Insert after page (0 = start)",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "count",
        "label": "How many",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "size",
        "label": "Size",
        "type": "select",
        "defaultValue": "same",
        "options": [
            {
                "value": "same",
                "label": "Same as neighbour"
            },
            {
                "value": "a4",
                "label": "A4"
            },
            {
                "value": "letter",
                "label": "Letter"
            }
        ]
    },
    {
        "id": "every",
        "label": "After every page",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes (for duplex printing)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { insertBlankPages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return insertBlankPages(inputs, fields);
}

export function InsertBlankPdfPagesPage() {
    return <FileTool name="Insert Blank PDF Pages" description="Insert blank pages anywhere in a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
