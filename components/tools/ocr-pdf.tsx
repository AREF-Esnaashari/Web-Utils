"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "dpi",
        "label": "Scan resolution",
        "type": "select",
        "defaultValue": "250",
        "options": [
            {
                "value": "200",
                "label": "200"
            },
            {
                "value": "250",
                "label": "250"
            },
            {
                "value": "300",
                "label": "300"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password (if any)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { ocrPdf } = await import("@/lib/ocr");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return ocrPdf(inputs, fields);
}

export function OcrPdfPage() {
    return <FileTool name="OCR PDF" description="Make scanned PDFs searchable with OCR, entirely in your browser." accept="application/pdf,.pdf,image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
