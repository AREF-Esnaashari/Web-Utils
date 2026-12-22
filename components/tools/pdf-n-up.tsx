"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "perSheet",
        "label": "Pages per sheet",
        "type": "select",
        "defaultValue": "2",
        "options": [
            {
                "value": "2",
                "label": "2"
            },
            {
                "value": "4",
                "label": "4"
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
    },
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
        "id": "border",
        "label": "Page borders",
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
    const { nUp } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return nUp(inputs, fields);
}

export function PdfNUpPage() {
    return <FileTool name="PDF N-Up" description="Print 2, 4, 6 or 9 PDF pages on one sheet." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
