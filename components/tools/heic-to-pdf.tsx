"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "page",
        "label": "Page size",
        "type": "select",
        "defaultValue": "photo",
        "options": [
            {
                "value": "photo",
                "label": "Same as photo"
            },
            {
                "value": "a4",
                "label": "A4"
            }
        ]
    },
    {
        "id": "quality",
        "label": "JPEG quality",
        "defaultValue": "90",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { heicToPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return heicToPdf(inputs, fields);
}

export function HeicToPdfPage() {
    return <FileTool name="HEIC To PDF" description="Combine iPhone HEIC photos into a PDF." accept="image/heic,image/heif,.heic,.heif" multiple={true} fields={FIELDS} runTool={runTool} />;
}
