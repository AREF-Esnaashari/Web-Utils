"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages to duplicate",
        "defaultValue": ""
    },
    {
        "id": "copies",
        "label": "Copies",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "where",
        "label": "Insert copies",
        "type": "select",
        "defaultValue": "after",
        "options": [
            {
                "value": "after",
                "label": "After each page"
            },
            {
                "value": "end",
                "label": "At the end"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { duplicatePages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return duplicatePages(inputs, fields);
}

export function DuplicatePdfPagesPage() {
    return <FileTool name="Duplicate PDF Pages" description="Repeat pages in a PDF, after themselves or at the end." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
