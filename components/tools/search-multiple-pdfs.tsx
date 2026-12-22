"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "query",
        "label": "Search for",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "caseSensitive",
        "label": "Match case",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { searchPdfs } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return searchPdfs(inputs, fields);
}

export function SearchMultiplePdfsPage() {
    return <FileTool name="Search Multiple PDFs" description="Search for a word or phrase across many PDF files at once." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
