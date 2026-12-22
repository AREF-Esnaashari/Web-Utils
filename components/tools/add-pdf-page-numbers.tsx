"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "bottom-center",
        "options": [
            {
                "value": "bottom-center",
                "label": "Bottom centre"
            },
            {
                "value": "bottom-right",
                "label": "Bottom right"
            },
            {
                "value": "bottom-left",
                "label": "Bottom left"
            },
            {
                "value": "bottom-outside",
                "label": "Bottom outside (books)"
            },
            {
                "value": "top-center",
                "label": "Top centre"
            },
            {
                "value": "top-right",
                "label": "Top right"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format ({n}, {total}; or roman)",
        "defaultValue": "{n}"
    },
    {
        "id": "start",
        "label": "Start at",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "skipFirst",
        "label": "Skip cover page",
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
    const { addPageNumbers } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addPageNumbers(inputs, fields);
}

export function AddPdfPageNumbersPage() {
    return <FileTool name="Add PDF Page Numbers" description="Number PDF pages in any corner, with Roman numerals or 'Page X of Y'." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
