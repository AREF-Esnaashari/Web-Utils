"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "date",
        "label": "Date (empty = today)",
        "type": "text",
        "defaultValue": "",
        "placeholder": "YYYY-MM-DD"
    },
    {
        "id": "label",
        "label": "Label (optional)",
        "type": "text",
        "defaultValue": "",
        "placeholder": "e.g. Received"
    },
    {
        "id": "pageNumbers",
        "label": "Add page numbers",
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
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "bottom-right",
        "options": [
            {
                "value": "bottom-right",
                "label": "Bottom right"
            },
            {
                "value": "bottom-center",
                "label": "Bottom centre"
            },
            {
                "value": "bottom-left",
                "label": "Bottom left"
            },
            {
                "value": "top-right",
                "label": "Top right"
            },
            {
                "value": "top-center",
                "label": "Top centre"
            },
            {
                "value": "top-left",
                "label": "Top left"
            }
        ]
    },
    {
        "id": "fontSize",
        "label": "Font size",
        "type": "number",
        "defaultValue": "10"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { dateStamp } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return dateStamp(inputs, fields);
}

export function PdfDateStampPage() {
    return <FileTool name="PDF Date Stamp" description="Stamp a date (and optional label and page numbers) on every PDF page." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
