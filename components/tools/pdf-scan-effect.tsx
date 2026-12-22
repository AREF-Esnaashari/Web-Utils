"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "color",
        "label": "Colour",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "Greyscale"
            },
            {
                "value": "yes",
                "label": "Keep colour"
            }
        ]
    },
    {
        "id": "tilt",
        "label": "Tilt (degrees)",
        "defaultValue": "0.6",
        "type": "number"
    },
    {
        "id": "noise",
        "label": "Noise",
        "defaultValue": "12",
        "type": "number"
    },
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { scanEffect } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return scanEffect(inputs, fields);
}

export function PdfScanEffectPage() {
    return <FileTool name="PDF Scan Effect" description="Make a PDF look like it was printed and scanned." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
