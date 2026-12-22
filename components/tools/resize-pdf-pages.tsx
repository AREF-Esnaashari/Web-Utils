"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "size",
        "label": "Page size",
        "type": "select",
        "defaultValue": "a4",
        "options": [
            {
                "value": "a4",
                "label": "A4"
            },
            {
                "value": "letter",
                "label": "US Letter"
            },
            {
                "value": "legal",
                "label": "US Legal"
            },
            {
                "value": "a3",
                "label": "A3"
            },
            {
                "value": "a5",
                "label": "A5"
            },
            {
                "value": "tabloid",
                "label": "Tabloid"
            }
        ]
    },
    {
        "id": "orientation",
        "label": "Orientation",
        "type": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Match each page"
            },
            {
                "value": "portrait",
                "label": "Portrait"
            },
            {
                "value": "landscape",
                "label": "Landscape"
            }
        ]
    },
    {
        "id": "margin",
        "label": "Margin (pt)",
        "type": "number",
        "defaultValue": "0"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { resizePages } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return resizePages(inputs, fields);
}

export function ResizePdfPagesPage() {
    return <FileTool name="Resize PDF Pages" description="Change the page size of a PDF to A4, Letter, Legal, A3, A5 or Tabloid." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
