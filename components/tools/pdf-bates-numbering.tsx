"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "prefix",
        "label": "Prefix",
        "type": "text",
        "defaultValue": "ABC"
    },
    {
        "id": "start",
        "label": "Start number",
        "type": "number",
        "defaultValue": "1"
    },
    {
        "id": "digits",
        "label": "Digits",
        "type": "number",
        "defaultValue": "6"
    },
    {
        "id": "suffix",
        "label": "Suffix",
        "type": "text",
        "defaultValue": ""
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
    const { batesNumber } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batesNumber(inputs, fields);
}

export function PdfBatesNumberingPage() {
    return <FileTool name="PDF Bates Numbering" description="Add Bates numbers to every page of a PDF for legal documents." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
