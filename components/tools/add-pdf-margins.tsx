"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "margin",
        "label": "Margin",
        "defaultValue": "10",
        "type": "number"
    },
    {
        "id": "unit",
        "label": "Unit",
        "type": "select",
        "defaultValue": "mm",
        "options": [
            {
                "value": "mm",
                "label": "mm"
            },
            {
                "value": "pt",
                "label": "points"
            },
            {
                "value": "in",
                "label": "inches"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { addMargins } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addMargins(inputs, fields);
}

export function AddPdfMarginsPage() {
    return <FileTool name="Add PDF Margins" description="Add white space around every PDF page for binding or notes." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
