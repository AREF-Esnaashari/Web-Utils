"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "raw",
        "label": "Show recognised text",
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
    const { scanReceipt } = await import("@/lib/ocr");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return scanReceipt(inputs, fields);
}

export function ReceiptScannerPage() {
    return <FileTool name="Receipt Scanner" description="Read receipts with OCR and export the items and total to CSV." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
