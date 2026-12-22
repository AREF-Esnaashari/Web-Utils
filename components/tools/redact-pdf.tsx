"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "terms",
        "label": "Words to remove (comma separated)",
        "defaultValue": ""
    },
    {
        "id": "emails",
        "label": "Email addresses",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "Keep"
            },
            {
                "value": "yes",
                "label": "Redact"
            }
        ]
    },
    {
        "id": "phones",
        "label": "Phone numbers",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "Keep"
            },
            {
                "value": "yes",
                "label": "Redact"
            }
        ]
    },
    {
        "id": "dpi",
        "label": "Resolution",
        "type": "select",
        "defaultValue": "200",
        "options": [
            {
                "value": "150",
                "label": "150 DPI"
            },
            {
                "value": "200",
                "label": "200 DPI"
            },
            {
                "value": "300",
                "label": "300 DPI"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { redactPdf } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return redactPdf(inputs, fields);
}

export function RedactPdfPage() {
    return <FileTool name="Redact PDF" description="Permanently black out words, emails and phone numbers in a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
